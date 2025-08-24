// logic to display current year
document.querySelector(".year").innerHTML = new Date().getFullYear();

// logic to show nav
const menu_btn = document.querySelector(".menu-btn")
const nav = document.querySelector("nav")

menu_btn.addEventListener("click", show_nav)

function show_nav(){
    nav.classList.toggle("show-nav")
    menu_btn.classList.toggle("change-bg")
}

// logic to get data from users
const location_form = document.querySelector(".location-form");

location_form.addEventListener('submit', get_weather_details)


async function get_weather_details(event){
    event.preventDefault()

    // get the location
    let location = document.querySelector(".location-input").value

    // connect to the API
 const url = `https://yahoo-weather5.p.rapidapi.com/weather?location=${location}&format=json&u=f`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'bca7fb8cddmshe45400b36022f6ap138b8ajsn9bfe6d21d6a6',
		'x-rapidapi-host': 'yahoo-weather5.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
  
    let temp_fah = result.current_observation.condition.temperature
    let humidity = result.current_observation.atmosphere.humidity
    let wind = `${result.current_observation.wind.speed} ${result.current_observation.wind.direction}`
    let location = `${result.location.city} ${result.location.country}`
    let condition = result.current_observation.condition.text

    let celc_temp = (Number(temp_fah) - 32)/1.8

    document.querySelector(".fah-value").innerHTML = temp_fah
    document.querySelector(".location-value").innerHTML = location
    document.querySelector(".humidity-value").innerHTML = humidity
    document.querySelector(".wind-value").innerHTML = wind
    document.querySelector(".condition-value").innerHTML = condition
    document.querySelector(".celc-value").innerHTML = celc_temp.toFixed(1)



}catch(error){
        console.log(err)
}


}