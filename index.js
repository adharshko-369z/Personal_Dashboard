
fetch('https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=nature')
	.then(res => res.json())
	.then(data => {
		document.body.style.backgroundImage = `url(${data.urls.full})`
		document.getElementById('profile').textContent = `By: ${data.user.name}`
	})
	.catch(() =>{
		document.body.style.backgroundImage = `url(https://images.unsplash.com/photo-1539485420953-992679a61975?crop=entropy&cs=srgb&fm=jpg&ixid=M3wxNDI0NzB8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzAyODg3MjR8&ixlib=rb-4.1.0&q=85)`
		document.getElementById('profile').textContent = `By: Clark Tibbs`
	})


fetch ('https://api.coingecko.com/api/v3/coins/dogecoin')
    .then(res => res.json())
    .then(data =>{
		document.getElementById('crypto-head').innerHTML =`
		<img src='${data.image.small}'>
		<strong>${data.id}</strong>                 
		`
		document.getElementById('crypto-main').innerHTML = `
		<p>✅: ₹${data.market_data.current_price.inr}</p>
		<p>⬆️: ₹${data.market_data.high_24h.inr}</p>
		<p>⬇️: ₹${data.market_data.low_24h.inr}</p>
		`
		})
    .catch(err => console.error(err))


function updateTime(){
	const currentTime = new Date()
	document.getElementById('time').textContent = currentTime.toLocaleTimeString('en-IN',{timeStyle:'short'})
}

setInterval(updateTime,1000)

navigator.geolocation.getCurrentPosition(position=>{
	fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&units=metric&appid=${CONFIG.weather_API_KEY}`)
		.then(res => res.json())
		.then(data => {
			console.log(data)
			const iconUrl = data.weather[0].icon
			const temperature = Math.round(data.main.temp)
			document.getElementById('weather').innerHTML=`
			<img src='https://openweathermap.org/img/wn/${iconUrl}@2x.png'> 
			<p class='weather-temp'>${temperature}º</p>
			<p class='weather-city'>${data.name}</p>
			`
		})
		.catch(err => console.error(err))
})

