import { useState } from 'react'
import jsQR from 'jsqr'

function inspectUrl(value) {
  const candidate = value.trim()
  const normalized = /^[a-z][a-z\d+.-]*:\/\//i.test(candidate) ? candidate : `https://${candidate}`

  try {
    const url = new URL(normalized)
    if (!['http:', 'https:'].includes(url.protocol)) {
      return { error: 'Поддерживаются только HTTP- и HTTPS-адреса.' }
    }

    const warnings = []
    if (url.protocol === 'http:') warnings.push('Соединение не защищено HTTPS.')
    if (url.username || url.password) warnings.push('В адрес встроены данные для входа.')
    if (url.hostname.startsWith('xn--') || url.hostname.split('.').some((part) => part.startsWith('xn--'))) {
      warnings.push('Домен содержит Punycode; внимательно сверьте написание.')
    }
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(url.hostname)) warnings.push('Адрес использует IP вместо привычного доменного имени.')
    if (/(login|verify|secure|account|bonus|gift|claim)/i.test(`${url.hostname}${url.pathname}`)) {
      warnings.push('В адресе есть слова, часто встречающиеся в приманках. Само по себе это не доказывает обман.')
    }

    return {
      url: `${url.hostname}${url.pathname === '/' ? '' : url.pathname}${url.search}`,
      warnings,
      risk: warnings.length >= 3 ? 'high' : warnings.length ? 'mid' : 'low',
    }
  } catch {
    return { error: 'Не удалось разобрать адрес. Проверьте его и попробуйте снова.' }
  }
}

export default function LinkScanner({ onCheck }) {
  const [value, setValue] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function check(raw = value) {
    const inspected = inspectUrl(raw)
    if (inspected.error) {
      setError(inspected.error)
      setResult(null)
      return
    }
    setError('')
    setResult(inspected)
    onCheck()
  }

  async function scanQr(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Выберите файл изображения с QR-кодом.')
      return
    }

    const imageUrl = URL.createObjectURL(file)
    try {
      const image = new Image()
      image.src = imageUrl
      await image.decode()
      if (image.width * image.height > 16000000) {
        setError('Изображение слишком большое для локального сканирования.')
        return
      }

      const canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      const context = canvas.getContext('2d', { willReadFrequently: true })
      if (!context) throw new Error('Canvas недоступен')
      context.drawImage(image, 0, 0)
      const pixels = context.getImageData(0, 0, image.width, image.height)
      const decoded = jsQR(pixels.data, pixels.width, pixels.height)
      if (!decoded) {
        setError('QR-код не найден. Попробуйте изображение чётче.')
        return
      }
      setValue(decoded.data)
      check(decoded.data)
    } catch {
      setError('Не удалось прочитать изображение. Выберите другой файл.')
    } finally {
      URL.revokeObjectURL(imageUrl)
      event.target.value = ''
    }
  }

  return (
    <div className="box lc">
      <p className="muted">Адрес и изображение QR обрабатываются только в этом браузере. Сканер не открывает ссылки и не подтверждает их безопасность.</p>
      <form onSubmit={(event) => { event.preventDefault(); check() }}>
        <label htmlFor="url-check">Адрес ссылки</label>
        <input id="url-check" type="text" inputMode="url" value={value} onChange={(event) => setValue(event.target.value)} placeholder="example.com/path" />
        <button className="btn" type="submit">Проверить адрес</button>
      </form>
      <label htmlFor="qr-image">Или выбрать изображение QR-кода</label>
      <input id="qr-image" type="file" accept="image/*" onChange={scanQr} />
      {error && <p className="error" role="alert">{error}</p>}
      {result && (
        <div className={`result risk ${result.risk}`} role="status">
          <h3>{result.risk === 'high' ? 'Есть несколько поводов насторожиться' : result.risk === 'mid' ? 'Проверьте адрес внимательно' : 'Явных признаков в адресе не найдено'}</h3>
          <p><b>Адрес:</b> <code>{result.url}</code></p>
          {result.warnings.length > 0
            ? <ul>{result.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>
            : <p>Автоматическая проверка не заменяет проверку домена и источника ссылки.</p>}
        </div>
      )}
    </div>
  )
}
