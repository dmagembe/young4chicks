const updateStock = document.getElementById('updateStock')
const chickRequest = document.getElementById('chickRequest')
const farmerList = document.getElementById('farmerList')
const takenChicks = document.getElementById('takenChicks')
const availableStock = document.getElementById('availableStock')
const repList = document.getElementById('repList')
const income = document.getElementById('income')
const profile = document.getElementById('profile')
const updateStockArea = document.getElementById('updateStockArea')
const availableStockArea = document.getElementById('availableStockArea')
const takenChicksArea = document.getElementById('takenChicksArea')
const farmerListArea = document.getElementById('farmerListArea')
const chickRequestArea = document.getElementById('chickRequestArea')
const repListArea = document.getElementById('repListArea')
const incomeArea = document.getElementById('incomeArea')
const profileArea = document.getElementById('profileArea')
const hideAllAreas = () => {
  const areas = [
    updateStockArea,
    chickRequestArea,
    farmerListArea,
    takenChicksArea,
    availableStockArea,
    repListArea,
    incomeArea,
    profileArea
  ];
  areas.forEach(area => area.classList.add('d-none'));
};
const removeActive = () => {
  const button = [
    updateStock,
    chickRequest,
    farmerList,
    takenChicks,
    availableStock,
    repList,
    income,
    profile
  ];
  button.forEach(button => button.classList.remove('active'));
};

updateStock.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  updateStockArea.classList.remove('d-none');
  updateStock.classList.add('active')
});

chickRequest.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  chickRequestArea.classList.remove('d-none');
  chickRequest.classList.add('active')
});

farmerList.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  farmerListArea.classList.remove('d-none');
  farmerList.classList.add('active')
});

takenChicks.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  takenChicksArea.classList.remove('d-none');
  takenChicks.classList.add('active')
});
availableStock.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  availableStockArea.classList.remove('d-none');
  availableStock.classList.add('active')
});

repList.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  repListArea.classList.remove('d-none');
  repList.classList.add('active')
});

income.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  incomeArea.classList.remove('d-none');
  income.classList.add('active')
});

profile.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  profileArea.classList.remove('d-none');
  profile.classList.add('active')
});



