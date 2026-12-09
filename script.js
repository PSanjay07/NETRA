//====================
//clock
//====================

function updateClock()
{
    const clock = document.getElementById("clock");

    if(clock)
    {
        clock.textContent = new Date().toLocaleTimeString();

    }
}

updateClock();
setInterval(updateClock, 1000);
//=======================
//ROVER DATA
//=======================

const rovers = [
    {id:"R-01",zone:"Library",status:"Offline",battery:92,temperature:34,distance : 1},
    {id:"R-02",zone:"SBI",status:"Online",battery:96,temperature:35, distance : 1.5},
    {id:"R-03",zone:"Fed-Block",status:"Online",battery:82,temperature:64, distance : 2},
    {id:"R-04",zone:" R-Block",status:"Online",battery:89,temperature:39, distance : 2.5},
    {id:"R-05",zone:"KGH",status:"Online",battery:45,temperature:54, distance : 3},
    {id:"R-06",zone:"S-Block",status:"Online",battery:74,temperature:38, distance : 3.5}
    
];
function updateDashboard()
{
    //=========================
//Change Online Count
//=========================
const online = rovers.filter(rover => rover.status === "Online").length;
const onlineCount = document.getElementById("online-count");
onlineCount.textContent = online +"/"+rovers.length;


  //=====================
  //Calculate Average Battery
  //=====================

  const totalBattery = rovers.reduce((sum,rover) => sum + rover.battery,0);
  const average = totalBattery / rovers.length;
  const averageBattery = document.getElementById("average-battery");
  averageBattery.textContent = Math.round(average) + "%";

  //======================
  //Calculate Alert Count
  //=====================
  const alertCount = rovers.reduce((count,rover) => {
    return count + (rover.battery < 20 ? 1 : 0 + (rover.temperature > 35 ? 1 : 0))
  } ,0 );
  const alertElement = document.getElementById("alert-count");
  alertElement.textContent = alertCount;

  //=====================
  //Calculate Distance
  //=====================
  const distance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
  const distanceElement = document.getElementById("distance");
  distanceElement.textContent = distance.toFixed(1) + "km";

}

updateDashboard();

//=====================
  //Create Selected Rover 
  //=====================
  let selectorRover = rovers[0];
  //=====================
  //Render Fleet Data
  //=====================
   function renderFleet(rovers)
   {
        const fleetBody = document.getElementById("fleet-body");
        fleetBody.innerHTML = "";
        for(let rover of rovers )
        {
            const row = document.createElement("tr");


            row.innerHTML = `
                <td>${rover.id}</td>
                <td>${rover.zone}</td>
                <td>${rover.status}</td>
                <td>${rover.battery}%</td>
                <td>${rover.temperature}℃</td>
            `;

            fleetBody.appendChild(row);
            row.addEventListener("click" , function(){
                selectorRover = rover;
                //updateSelectedRover();
                renderFleet(rovers);
            });
            if(rover.id === selectorRover.id)
            {
                row.classList.add("selected-row");
            }

        }    
   }

   renderFleet(rovers);


   //=====================
  //Rover Fleet Data By Search 
  //=====================

  document.getElementById("rover-search").addEventListener(
    "input",function(){
        const searchText = this.value.toLowerCase();
        const filteredRovers = rovers.filter(function(rover){
            return rover.id.toLocaleLowerCase().includes(searchText);
        });

         renderFleet(filteredRovers);
    }
  );

    //=====================
  //Simulated Rover Telemetry
  //=====================
//function with no keyword are called syncronous function(as below) for asyncronous vise versa 
  function simulateRoverData(){
    rovers.forEach(rover=>{
        if(rover.status !== "Online") return;
        rover.battery = Math.max(0, rover.battery - Math.random() * 0.1);

        if(rover.battery === 0)
            rover.status = "Offline";

        rover.temperature += (Math.random() - 0.5) * 0.8 ;
        rover.temperature = Math.max(25, Math.min(55, rover.temperature));
        
    });
    updateDashboard();
        renderFleet(rovers);

  }
   simulateRoverData();
  setInterval(simulateRoverData, 2000);

