import { useEffect, useState } from 'react'
import { SITE, type Release } from '../data/site'

const API = `https://api.github.com/repos/${SITE.repo}/releases/latest`

interface GithubAsset {
  name: string
  size: number
  browser_download_url: string
}

interface GithubRelease {
  tag_name?: string
  name?: string
  html_url?: string
  published_at?: string
  assets?: GithubAsset[]
}

/**
 * Empieza con la versión compilada en `release.json` y, si el repositorio es
 * público, se actualiza sola consultando la última Release de GitHub.
 * Si es privado, la consulta falla sin ruido y se queda el valor local.
 */
export function useRelease(initial: Release): Release {
  const [release, setRelease] = useState<Release>(initial)

  useEffect(() => {
    if (!SITE.repoPublic) return

    const controller = new AbortController()

    fetch(API, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: GithubRelease | null) => {
        if (!data) return
        const asset = data.assets?.find((item) => /Aural-Setup-.*\.exe$/i.test(item.name))
        if (!asset || !data.tag_name) return

        setRelease((current) => ({
          ...current,
          version: data.tag_name!.replace(/^v/i, ''),
          tag: data.tag_name!,
          published_at: data.published_at || current.published_at,
          size: asset.size,
          file: asset.name,
          url: asset.browser_download_url,
          release_url: data.html_url || current.release_url,
          // Si es la misma Release ya compilada, conserva el SHA-256 conocido.
          sha256: data.tag_name === current.tag ? current.sha256 : null,
        }))
      })
      .catch(() => {
        /* repositorio privado o sin red: se usa la versión compilada */
      })

    return () => controller.abort()
  }, [])

  return release
}
