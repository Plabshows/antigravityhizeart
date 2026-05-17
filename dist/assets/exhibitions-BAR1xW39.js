import"./main-WINFEJL1.js";async function e(){try{let e=await(await fetch(`/data/exhibitions.json`)).json(),t=document.getElementById(`exhibitions-list`);t.innerHTML=e.map(e=>`
            <div class="exhibition-row">
              <div class="label-caps">${e.year}</div>
              <div>
                <h3 style="font-family: var(--f-heading); font-size: 1.25rem;">${e.title}</h3>
                <p class="text-body" style="color: #666;">${e.type}</p>
              </div>
              <div class="text-body">${e.location}</div>
            </div>
          `).join(``)}catch(e){console.error(`Error loading exhibitions data:`,e)}}document.addEventListener(`DOMContentLoaded`,e);