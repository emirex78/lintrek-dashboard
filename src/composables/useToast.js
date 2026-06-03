export function useToast() {
  let container = null

  function ensureContainer() {
    if (container) return container
    container = document.createElement('div')
    container.style.position = 'fixed'
    container.style.right = '20px'
    container.style.bottom = '20px'
    container.style.display = 'flex'
    container.style.flexDirection = 'column'
    container.style.gap = '8px'
    container.style.zIndex = '9999'
    document.body.appendChild(container)
    return container
  }

  function show(message, type = 'success', timeout = 4000) {
    const root = ensureContainer()
    const el = document.createElement('div')
    el.textContent = message
    el.style.padding = '10px 14px'
    el.style.borderRadius = '8px'
    el.style.color = '#fff'
    el.style.fontSize = '14px'
    el.style.boxShadow = '0 6px 18px rgba(2,6,23,0.08)'
    el.style.transition = 'opacity 0.25s ease, transform 0.25s ease'
    el.style.opacity = '0'
    el.style.transform = 'translateY(6px)'

    if (type === 'error') {
      el.style.background = '#ef4444'
    } else {
      el.style.background = '#4f46e5'
    }

    root.appendChild(el)
    // force reflow
    void el.offsetWidth
    el.style.opacity = '1'
    el.style.transform = 'translateY(0)'

    const tid = setTimeout(() => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(6px)'
      setTimeout(() => {
        clearTimeout(tid)
        el.remove()
      }, 250)
    }, timeout)
  }

  return { show }
}

export default useToast
