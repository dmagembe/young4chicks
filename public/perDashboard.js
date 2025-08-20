const chickRequest = document.getElementById('chickRequest')
const farmerList = document.getElementById('farmerList')
const takenChicks = document.getElementById('takenChicks')
const regRequests =document.getElementById('regRequests')
const profile = document.getElementById('profile')
const takenChicksArea = document.getElementById('takenChicksArea')
const farmerListArea = document.getElementById('farmerListArea')
const chickRequestArea = document.getElementById('chickRequestArea')
const profileArea = document.getElementById('profileArea')
const regRequestArea =document.getElementById('regRequestsArea')
const hideAllAreas = () => {
  const areas = [
    chickRequestArea,
    farmerListArea,
    takenChicksArea,
    profileArea,
    regRequestArea
  ];
  areas.forEach(area => area.classList.add('d-none'));
};
const removeActive = () => {
  const button = [
    chickRequest,
    farmerList,
    takenChicks,
    profile,
    regRequests
  ];
  button.forEach(button => button.classList.remove('active'));
};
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
profile.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  profileArea.classList.remove('d-none');
  profile.classList.add('active')
});
regRequests.addEventListener('click', () => {
  hideAllAreas();
  removeActive()
  regRequestArea.classList.remove('d-none');
  regRequests.classList.add('active')
});