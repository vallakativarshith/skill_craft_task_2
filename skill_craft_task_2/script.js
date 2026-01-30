// Stopwatch logic: start / pause / reset / lap
document.addEventListener('DOMContentLoaded', () => {
	const display = document.getElementById('display')
	const startPause = document.getElementById('startPause')
	const lapBtn = document.getElementById('lap')
	const resetBtn = document.getElementById('reset')
	const lapsList = document.getElementById('lapsList')

	let startTime = 0
	let elapsed = 0
	let rafId = null
	let running = false
	let lapCount = 0
	const laps = []

	function formatTime(ms) {
		const totalCentiseconds = Math.floor(ms / 10)
		const cs = totalCentiseconds % 100
		const seconds = Math.floor(totalCentiseconds / 100) % 60
		const minutes = Math.floor(totalCentiseconds / 6000) % 60
		const hours = Math.floor(totalCentiseconds / 360000)
		const hh = hours > 0 ? String(hours).padStart(2, '0') + ':' : ''
		return hh + String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0') + '.' + String(cs).padStart(2, '0')
	}

	function renderDisplay(ms) {
		display.textContent = formatTime(ms)
	}

	function tick() {
		const now = performance.now()
		elapsed = now - startTime
		renderDisplay(elapsed)
		rafId = requestAnimationFrame(tick)
	}

	function start() {
		startTime = performance.now() - elapsed
		rafId = requestAnimationFrame(tick)
		running = true
		startPause.textContent = 'Pause'
		startPause.setAttribute('aria-pressed', 'true')
		lapBtn.disabled = false
		resetBtn.disabled = true
	}

	function pause() {
		cancelAnimationFrame(rafId)
		running = false
		startPause.textContent = 'Start'
		startPause.setAttribute('aria-pressed', 'false')
		lapBtn.disabled = true
		resetBtn.disabled = elapsed === 0
	}

	function reset() {
		elapsed = 0
		renderDisplay(0)
		lapCount = 0
		laps.length = 0
		lapsList.innerHTML = ''
		resetBtn.disabled = true
		lapBtn.disabled = true
	}

	function addLap() {
		lapCount += 1
		const time = elapsed
		laps.unshift(time) // newest first
		const li = document.createElement('li')
		li.innerHTML = `<strong>Lap ${lapCount}</strong><span>${formatTime(time)}</span>`
		lapsList.prepend(li)
		resetBtn.disabled = true
		if (!running) resetBtn.disabled = false
	}

	// wire up buttons
	startPause.addEventListener('click', () => {
		if (!running) start(); else pause()
	})

	lapBtn.addEventListener('click', () => {
		if (!running) return
		addLap()
		resetBtn.disabled = true
	})

	resetBtn.addEventListener('click', () => {
		if (running) return
		reset()
	})

	// keyboard shortcuts
	document.addEventListener('keydown', (e) => {
		if (e.code === 'Space') {
			e.preventDefault()
			startPause.click()
		} else if (e.key.toLowerCase() === 'l') {
			if (!lapBtn.disabled) lapBtn.click()
		} else if (e.key.toLowerCase() === 'r') {
			if (!resetBtn.disabled) resetBtn.click()
		}
	})

	// initialize UI
	renderDisplay(0)
	lapBtn.disabled = true
	resetBtn.disabled = true
})

