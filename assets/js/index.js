const Allinks = document.querySelectorAll("nav a");
const Allections = document.querySelectorAll("section");
const searchInput = document.getElementById("apod-date-input");

var datenow = new Date().toISOString().split("T")[0];
searchInput.value = datenow;

Allinks.forEach((link) => {
  link.addEventListener("click", function () {
    Allections.forEach((sec) => {
      sec.classList.add("hidden");
    });

    Allinks.forEach((l) => {
      l.classList.remove("bg-blue-500/10", "text-blue-400");
      l.classList.add("text-slate-300");
    });

    this.classList.add("bg-blue-500/10", "text-blue-400");
    this.classList.remove("text-slate-300");

    document.getElementById(this.getAttribute("data-section")).classList.remove("hidden");
  });
});

getSpaceToday(datenow);

async function getSpaceToday(date) {
  document.getElementById("apod-loading").classList.remove("hidden");
  document.getElementById("apod-image").classList.add("hidden");
  document.getElementById("apod-explanation").innerHTML = "loading..........";

  fetch(
    `https://api.nasa.gov/planetary/apod?api_key=CW2qFIbRLlJcdeIMYdg0RuXNtda0dLOivl1d5ft8&date=${date}`,
  )
    .then((res) => {
      return res.json();
    })
    .then((response) => {
      console.log(response);

      let myDate = new Date().toLocaleDateString("en-us", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });

      console.log(myDate);

      document.getElementById("apod-image").setAttribute("src", response.hdurl);
      document.getElementById("apod-explanation").innerHTML =
        response.explanation;
      document.getElementById("apod-date").innerHTML =
        `Astronomy Picture of the Day - ${myDate}`;
      document.getElementById("apod-date-info").innerHTML = response.date;
      document.getElementById("apod-date-detail").innerHTML = response.date;
    })
    .finally(() => {
      document.getElementById("apod-loading").classList.add("hidden");
      document.getElementById("apod-image").classList.remove("hidden");
    });
}

document.getElementById("demo").innerHTML = datenow;

document.getElementById("load-date-btn").addEventListener("click", function () {
  getSpaceToday(searchInput.value);
});

document
  .getElementById("today-apod-btn")
  .addEventListener("click", function () {
    getSpaceToday(datenow);
  });

searchInput.addEventListener("input", function () {
  document.getElementById("demo").innerHTML = searchInput.value;
});





async function getLunches() {
  try {
    const res = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`);
    const response = await res.json();
    const launches = response.results;
    displayFeatured(launches[0]);
    displayLunchesGrid(launches);
  } catch (error) {
    console.error("Error:", error);
  }
}

function displayFeatured(launch) {
  if (!launch) return;

  const launchDate = new Date(launch.net);
  const dateStr = launchDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const timeStr = launchDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }) + " UTC";

  document.getElementById("featured-launch").innerHTML = `
    <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
      <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
        <div class="flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                <i class="fas fa-star"></i> Featured Launch
              </span>
              <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                ${launch.status.abbrev}
              </span>
            </div>
            <h3 class="text-3xl font-bold mb-3 leading-tight">${launch.name}</h3>
            <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
              <div class="flex items-center gap-2">
                <i class="fas fa-building"></i> <span>${launch.launch_service_provider.name}</span>
              </div>
              <div class="flex items-center gap-2">
                <i class="fas fa-rocket"></i> <span>${launch.rocket.configuration.name}</span>
              </div>
            </div>
            <div class="grid xl:grid-cols-2 gap-4 mb-6">
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-calendar"></i> Launch Date</p>
                <p class="font-semibold">${dateStr}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-clock"></i> Launch Time</p>
                <p class="font-semibold">${timeStr}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-map-marker-alt"></i> Location</p>
                <p class="font-semibold text-sm">${launch.pad.location.name}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-globe"></i> Country</p>
                <p class="font-semibold">${launch.pad.country.alpha_3_code}</p>
              </div>
            </div>
            <p class="text-slate-300 leading-relaxed mb-6">${launch.mission ? launch.mission.description : "No description available."}</p>
          </div>
          <div class="flex flex-col md:flex-row gap-3">
            <button class="flex-1 px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> View Full Details
            </button>
          </div>
        </div>
        <div class="relative">
          <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
            <img src="${launch.image.image_url}" class="h-full w-full object-cover" alt="">
            <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>
        </div>
      </div>
    </div>`;
}

function displayLunchesGrid(Lunches) {
  let cartona = ``;
  for (let i = 1; i < Lunches.length; i++) {
    const launch = Lunches[i];
    const launchDate = new Date(launch.net);
    
    cartona += `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
          <img src="${launch.image.image_url}" class="h-full w-full object-cover" alt="">
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
              ${launch.status.abbrev}
            </span>
          </div>
        </div>
        <div class="p-5">
          <div class="mb-3">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
              ${launch.name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${launch.launch_service_provider.name}
            </p>
          </div>
          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>
              <span class="text-slate-300">${launchDate.toLocaleDateString()}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>
              <span class="text-slate-300">${launch.rocket.configuration.name}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
              <span class="text-slate-300 line-clamp-1">${launch.pad.location.name}</span>
            </div>
          </div>
          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
              Details
            </button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>`;
  }
  document.getElementById("launches-grid").innerHTML = cartona;
}

getLunches();
getPlantes()


var plantes=[]

function getPlantes() {
  fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`)
    .then((res) => {
      return res.json();
    })
    .then((response) => {
      console.log(response.bodies);
      plantes=response.bodies
      displayPlantes(response.bodies)
    });
}

function displayPlantes(plantes) {
  let cartona = ``;
  for (let index = 0; index < plantes.length; index++) {
    cartona += `
      <div
        onclick="displayDetails(${index})"
        class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
        style="--planet-color: #eab308"
        onmouseover="this.style.borderColor = '#eab30880'"
        onmouseout="this.style.borderColor = '#334155'"
      >
        <div class="relative mb-3 h-24 flex items-center justify-center">
          <img
           class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
            src="${plantes[index].image}"
            alt="${plantes[index].name}"
          />
        </div>
        <h4 class="font-semibold text-center text-sm">
          ${plantes[index].name}
        </h4>
        <p class="text-xs text-slate-400 text-center">${(plantes[index].semimajorAxis / 1495978707e-1).toFixed(2)} AU</p>
      </div>
    `;
  }
  document.getElementById("planets-grid").innerHTML = cartona;
}


function displayDetails(index){
console.log(index)
document.getElementById('planet-detail-image').setAttribute("src",plantes[index].image)
document.getElementById('planet-detail-name').innerHTML=plantes[index].name
document.getElementById('planet-detail-description').innerHTML=plantes[index].description
}