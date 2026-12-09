(() => {
  for (const carousel of document.querySelectorAll('[data-process-carousel]')) {
    const track = carousel.querySelector('[data-process-track]')
    const controls = carousel.querySelector('[data-process-controls]')
    const previous = carousel.querySelector('[data-process-prev]')
    const next = carousel.querySelector('[data-process-next]')
    const total = track.children.length
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const interval = 4000
    let inView = false
    let hovered = false
    let touching = false
    let timer

    function currentIndex() {
      return Math.min(total - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth) || 0))
    }

    function move(step) {
      const current = currentIndex()
      const index = (current + step + total) % total
      track.scrollTo({
        left: index * track.clientWidth,
        behavior: reduceMotion.matches || Math.abs(index - current) > 1 ? 'instant' : 'smooth',
      })
    }

    function schedule() {
      clearTimeout(timer)
      const canAdvance = !reduceMotion.matches && inView && !hovered && !touching && !document.hidden && document.activeElement !== track
      if (canAdvance) {
        timer = setTimeout(() => {
          move(1)
          schedule()
        }, interval)
      }
    }

    previous.addEventListener('click', () => move(-1))
    next.addEventListener('click', () => move(1))
    track.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse') return
      touching = true
      schedule()
    })
    for (const event of ['pointerup', 'pointercancel']) {
      document.addEventListener(event, () => {
        if (!touching) return
        touching = false
        schedule()
      })
    }
    track.addEventListener('scroll', schedule, { passive: true })
    track.addEventListener('focus', schedule)
    track.addEventListener('blur', schedule)
    carousel.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return
      hovered = true
      schedule()
    })
    carousel.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return
      hovered = false
      schedule()
    })
    document.addEventListener('visibilitychange', schedule)
    reduceMotion.addEventListener('change', schedule)
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .4
      schedule()
    }, { threshold: .4 }).observe(track)
    track.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    })
    controls.hidden = false
    schedule()
  }
})()
