const knapp = document.getElementById("knapp");
const gather = document.getElementById("gather");
const moneys = document.getElementById("money");
let childunlock = (document.getElementById("childunlock").style.visibility =
  "hidden");
let oil = (document.getElementById("oilrig").style.visibility = "hidden");
let child = (document.getElementById("child").style.visibility = "hidden");
let stonk = (document.getElementById("stonks").style.visibility = "hidden");
let store = (document.getElementById("store").style.visibility = "hidden");
let president = (document.getElementById("president").style.visibility =
  "hidden");
let inflating = (document.getElementById("inflation").style.visibility =
  "hidden");
let inflatingcost = (document.getElementById("inflationcost").style.visibility =
  "hidden");
let inter = document.getElementById("inter");
const price = document.getElementById("money");
const oilrigdesc = document.getElementById("oildesc");
const oilrigcost = document.getElementById("oilrigcost");
let oiler = (document.getElementById("oiler").style.visibility = "hidden");
let stonkers = (document.getElementById("stonk").style.visibility = "hidden");
let storethatyoyucanbuy = (document.getElementById("stores").style.visibility =
  "hidden");
let presidante = (document.getElementById("pres").style.visibility = "hidden");
let upgradestore = (document.getElementById("upgradeshop").style.visibility =
  "hidden");
const storedesc = document.getElementById("storedesc");
const storecost = document.getElementById("storecost");

function klikk() {
  shells = shells + 1;
  totalseashellsgathered += seasell;
  document.getElementById("shells").textContent = shells;
  if (totalseashellsgathered >= 100) {
    inflating = document.getElementById("inflation").style.visibility =
      "visible";
    inflatingcost = document.getElementById("inflationcost").style.visibility =
      "visible";
  }
}
function winning() {
  if (votes >= 1100000) {
    document.getElementById("freemoneybutton").style.visibility = "visible";
  }
}
setInterval(winning, 20);
function visible() {
  if (money >= 10000) {
    oiler = document.getElementById("oiler").style.visibility = "visible";
  }
  if (money >= 25000) {
    stonkers = document.getElementById("stonk").style.visibility = "visible";
  }
  if (money >= 25) {
    childunlock = document.getElementById("childunlock").style.visibility =
      "visible";
    upgradestore = document.getElementById("upgradeshop").style.visibility =
      "visible";
  }
  if (money >= 1000000) {
    storethatyoyucanbuy = document.getElementById("stores").style.visibility =
      "visible";
  }
  if (money >= 5000000) {
    presidante = document.getElementById("pres").style.visibility = "visible";
  }
}
setInterval(visible, 100);

let kids = 0;
let kprice = 5;
let seasell = 1;
let pumps = 0;
let interest = 50;
let money = 0;
let pumpprice = 300;
let stock = 0;
let stockvalue = 100000;
let stockprice = 100000;
let storeamount = 0;
let storeprice = 100000;
let restock = 0;
let restockprice = 25000;
let votes = 0;
let approval = 0;
let oilselling = false;
let shells = 0;
let oilstash = 0;
let oilprice = 2000;
let stocking = 1;
let storeincome = 500000;
let stockmarketunlocked = false;
let presidentunlcoked = false;
let oilrigunlocked = false;
let childlabourunlocked = false;
let storeunlocked = false;
let inflationcost = 100;
let totalseashellsgathered = 0;
let childupgradecandy = false;
let childupgradelego = false;
let childupgradefigure = false;
let oilupgradescarcity = false;
let oilupgradefasterpipes = false;
let oilupgradedrones = false;
let oilupgrademonopolize = false;
let storeupgradeemployees = false;
let storeupgradebankrupt = false;
let storeupgradebogo = false;
let restockamount = 1000;
let campaigncost = 1000000;

function hirekid() {
  if (money >= kprice) {
    kids = kids + 1;
    money -= Math.round(kprice);
    kprice = kprice * 1.3;
    document.getElementById("kids").textContent = kids;
    document.getElementById("kprice").textContent = Math.round(kprice);
    document.getElementById("money").textContent =
      Math.round(money * 100) / 100;
  }
}
function kidgather() {
  money += kids;
  if (childupgradecandy == true) {
    money += kids / 2;
  }
  if (childupgradelego == true) {
    money += kids / 2;
  }
  if (childupgradefigure == true) {
    money += kids;
  }
  moneys.textContent = money;
}
setInterval(kidgather, 1000);
function low() {
  if (seasell > 0.01) {
    seasell -= 0.05;
    document.getElementById("seasell").textContent =
      Math.round(seasell * 100) / 100;
    interest *= 1.08;
    inter.textContent = Math.round(interest) + "%";
  }
}
function high() {
  seasell += 0.05;
  document.getElementById("seasell").textContent =
    Math.round(seasell * 100) / 100;
  interest /= 1.08;
  inter.textContent = Math.round(interest) + "%";
}
function buypump() {
  if (money >= pumpprice) {
    pumps += 1;
    pumpprice = pumpprice * 1.13;
    money -= Math.round(pumpprice);
    document.getElementById("pumps").textContent = pumps;
    document.getElementById("pumpprice").textContent = Math.round(pumpprice);
    moneys.textContent = Math.round(money);
  }
}
function childlabour() {
  if (money >= 25 && childlabourunlocked == false) {
    child = document.getElementById("child").style.visibility = "visible";
    money -= 25;
    childlabourunlocked = true;
    document.getElementById("money").textContent = money;
    document.getElementById("childdesc").textContent =
      "buy candy to make the children work better";
    document.getElementById("childlabourcost").textContent = "(75 money)";
  } else if (money >= 75 && childupgradecandy == false) {
    money -= 75;
    childupgradecandy = true;
    moneys.textContent = money;
    document.getElementById("childdesc").textContent =
      "give the kids who work hard legos so the kids will work harder";
    document.getElementById("childlabourcost").textContent = "(150 money)";
  } else if (money >= 150 && childupgradelego == false) {
    money -= 150;
    childupgradelego = true;
    moneys.textContent = money;
    document.getElementById("childdesc").textContent =
      "promise the kids action figures if they work hard so they will work harder (actually buying the kids an action figure is optinal)";
    document.getElementById("childlabourcost").textContent = "(350 money)";
  } else if (money >= 350 && childupgradefigure == false) {
    money -= 350;
    childupgradefigure = true;
    moneys.textContent = money;
    document.getElementById("childdesc").textContent = "upgrade maxed";
    document.getElementById("childlabourcost").textContent = "(upgrade maxed)";
  }
}
function oilrig() {
  if (money >= 10000 && oilrigunlocked == false) {
    oil = document.getElementById("oilrig").style.visibility = "visible";
    money -= 10000;
    oilrigunlocked = true;
    document.getElementById("money").textContent = money;
    oilrigdesc.textContent =
      "create scaricity so people will think the oil is more valuable";
    oilrigcost.textContent = "(15000 money)";
  } else if (money >= 15000 && oilupgradescarcity == false) {
    money -= 15000;
    oilupgradescarcity = true;
    moneys.textContent = money;
    oilrigdesc.textContent =
      "buy more efficient pipes so the pumps produce oil faster";
    oilrigcost.textContent = "(25000 money)";
  } else if (money >= 25000 && oilupgradefasterpipes == false) {
    money -= 25000;
    oilupgradefasterpipes = true;
    moneys.textContent = money;
    oilrigdesc.textContent = "buy drones so you can sell oil faster";
    oilrigcost.textContent = "(75000 money)";
  } else if (money >= 75000 && oilupgradedrones == false) {
    money -= 75000;
    oilupgradedrones = true;
    moneys.textContent = money;
    oilrigdesc.textContent = "monopolize for more money because why not";
    oilrigcost.textContent = "(150000 money)";
  } else if (money >= 150000 && oilupgrademonopolize == false) {
    money -= 150000;
    oilupgrademonopolize = true;
    moneys.textContent = money;
    oilrigdesc.textContent = "upgrade maxed";
    oilrigcost.textContent = "(upgrade maxed)";
  }
}
function stonks() {
  if (money >= 250000 && stockmarketunlocked == false) {
    stonk = document.getElementById("stonks").style.visibility = "visible";
    money -= 25000;
    stockmarketunlocked = true;
    document.getElementById("money").textContent = money;
  }
}
function stores() {
  if (money >= 1000000 && storeunlocked == false) {
    store = document.getElementById("store").style.visibility = "visible";
    money -= 1000000;
    storeunlocked = true;
    document.getElementById("money").textContent = money;
    storedesc.textContent = "buy employees to restock for you";
    storecost.textContent = "(750000 money)";
  } else if (money >= 750000 && storeupgradeemployees == false) {
    money -= 750000;
    storeupgradeemployees = true;
    moneys.textContent = money;
    storedesc.textContent =
      "bankrupt other stores so people have to come to you";
    storecost.textContent = "(1500000 money)";
  } else if (money >= 1500000 && storeupgradebankrupt == false) {
    money -= 1500000;
    storeupgradebankrupt = true;
    moneys.textContent = money;
    storedesc.textContent = "get more stock everytime you restock";
    storecost.textContent = "(2000000 money)";
  } else if (money >= 2000000 && storeupgradebogo == false) {
    money -= 2000000;
    storeupgradebogo = true;
    moneys.textContent = money;
    storedesc.textContent = "upgrade maxed";
    storecost.textContent = "(upgrade maxed)";
  }
}
function pres() {
  if (money >= 5000000 && presidentunlcoked == false) {
    president = document.getElementById("president").style.visibility =
      "visible";
    money -= 5000000;
    presidentunlcoked = true;
    document.getElementById("money").textContent = money;
    document.getElementById("presdesc").textContent =
      "go campaigning for a better approval rating";
    document.getElementById("prescost").textContent =
      "(" + campaigncost + " money )";
  } else if (money >= campaigncost && approval <= 90) {
    approval += 10;
    campaigncost *= 2;
    document.getElementById("aproval").textContent = approval + "%";
    document.getElementById("prescost").textContent =
      "(" + campaigncost + " money )";
  }
}
function inflation() {
  if (money >= inflationcost) {
    seasell *= 10;
    money -= inflationcost;
    inflationcost *= 20;
    document.getElementById("seasell").textContent = seasell;
    moneys.textContent = money;
    document.getElementById("inflationcost").textContent = inflationcost;
  }
}
function selling() {
  if (shells >= 1) {
    shells -= 1;
    money += seasell;
    document.getElementById("shells").textContent = shells;
    document.getElementById("money").textContent =
      Math.round(money * 100) / 100;
  }
}
setInterval(selling, 500);
function freemoney() {
  if (votes >= 1100000) {
    alert("you win");
  }
}
function oilmaking() {
  if (oilupgradefasterpipes == false) {
    oilstash += pumps;
  } else if (oilupgradefasterpipes == true) {
    oilstash += pumps * 2;
  }
  document.getElementById("oilstash").textContent = oilstash + "ml";
}
setInterval(oilmaking, 1000);

function oilpricing() {
  if (oilrigunlocked == true && oilupgradescarcity == false) {
    oilprice = Math.floor(Math.random() * 3500) + 500;
    document.getElementById("oilprice").textContent = oilprice;
  } else if (oilupgradescarcity == true && oilupgrademonopolize == false) {
    oilprice = Math.floor(Math.random() * 5000) + 1000;
    document.getElementById("oilprice").textContent = oilprice;
  } else if (oilupgrademonopolize == true) {
    oilprice = Math.floor(Math.random() * 5000) + 5000;
    document.getElementById("oilprice").textContent = oilprice;
  }
}
setInterval(oilpricing, 5000);

function startsell() {
  oilselling = true;
}
function stopsell() {
  oilselling = false;
}

function oilsell() {
  if (oilstash >= 1 && oilselling == true) {
    oilstash -= 1;
    money += oilprice;
    moneys.textContent = Math.round(money);
    document.getElementById("oilstash").textContent = oilstash + "ml";
    if (oilupgradedrones == true) {
      oilstash -= 1;
      money += oilprice;
      moneys.textContent = Math.round(money);
      document.getElementById("oilstash").textContent = oilstash + "ml";
    }
  }
}

setInterval(oilsell, 20);

function buystock() {
  if (money >= stockvalue) {
    stock += 1;
    money -= stockvalue;
    moneys.textContent = money;
    document.getElementById("stock").textContent = stock;
  }
}
function sellstock() {
  if (stock >= 1) {
    money += stockvalue;
    stock -= 1;
    moneys.textContent = money;
    document.getElementById("stock").textContent = stock;
  }
}
function sellallstock() {
  money += stockvalue * stock;
  stock -= stock;
  moneys.textContent = money;
  document.getElementById("stock").textContent = stock;
}

let stockrandom = 0;

function stockmarket() {
  stockrandom = Math.ceil(Math.random() * 2);
}

setInterval(stockmarket, 3000);
setInterval(stockup, 3000);

function stockdown() {
  stocking = Math.ceil(Math.random() * 4);
  stocking /= 100;
  console.log(stocking);
}

setInterval(stockdown, 3000);

function stockup() {
  if (stockrandom == 1 && stockmarketunlocked == true) {
    stockvalue += stockvalue * stocking;
    console.log(stockvalue);
    stockvalue = Math.round(stockvalue);
    document.getElementById("stockvalue").textContent = stockvalue;
    console.log(stockrandom);
  } else if (stockrandom == 2 && stockmarketunlocked == true) {
    stockvalue -= stockvalue * stocking;
    stockvalue = Math.round(stockvalue);
    console.log(stockvalue);
    document.getElementById("stockvalue").textContent = stockvalue;
  }
}

function buystore() {
  if (money >= storeprice) {
    money -= Math.round(storeprice);
    storeamount += 1;
    storeprice *= 1.13;
    moneys.textContent = money;
    document.getElementById("storeamount").textContent = storeamount;
    document.getElementById("storeprice").textContent = Math.round(storeprice);
  }
}
function storeselling() {
  if (restock >= 1) {
    restock -= storeamount;
    money += storeamount * storeincome;
    if (storeupgradebankrupt == true) {
      money += storeamount;
    }
    moneys.textContent = money;
    document.getElementById("restock").textContent = restock;
  }
}

setInterval(storeselling, 100);

function restocking() {
  if (storeupgradebogo == true) {
    restockamount = 2000;
  }
  if (money >= restockprice) {
    money -= restockprice;
    restock += restockamount;
    moneys.textContent = money;
    document.getElementById("restock").textContent = restock;
  }
}
function employeestock() {
  if (storeupgradebogo == true) {
    restockamount = 2000;
  }
  if (money >= restockprice && storeupgradeemployees == true && restock == 0) {
    money -= restockprice;
    restock += restockamount;
    moneys.textContent = money;
    document.getElementById("restock").textContent = restock;
  }
}
setInterval(employeestock, 20);

function voting() {
  vote = Math.ceil(Math.random() * 100);
  if (vote <= approval && presidentunlcoked == true) {
    votes += 1;
    document.getElementById("votes").textContent = votes + "/1100000";
  }
}

setInterval(voting, 50);
