
console.log("conected")
let coinContainer = document.getElementById('coin');
let coins = parseInt(document.getElementById('coin').innerText);


function emergencyCall(serviceName, phone){
  let table = document.getElementById("serviceTable");
  let row = document.createElement("tr");

  if(coins <= 0){
    alert("You don't have sufficient coins to make this call");
    return;
  }
  coins -= 20;
  coinContainer.innerText = coins;

  row.innerHTML = `
        <td class="px-4 py-2">
          ${serviceName}
        </td>
        <td class="px-4 py-2">
          ${phone}
        </td>
      `;
      table.appendChild(row);
  alert(serviceName + " calling... " + phone + ' ' + coins);
}

function clearHistory(){
    document.getElementById("serviceTable").innerHTML = "";
}

function increaseHeart(){
  let heartsContainer = document.getElementById('hearts');
  let hearts = parseInt(document.getElementById('hearts').innerText);

  hearts += 1;
  heartsContainer.innerText = hearts;
};

function copyNumber(num){
  navigator.clipboard.writeText(num);
  let copyContainer = document.getElementById('copyCount');
  let copyCount = parseInt(document.getElementById('copyCount').innerText);

  copyCount += 1;
  copyContainer.innerText = copyCount;
  
  alert('The number is copied');
}