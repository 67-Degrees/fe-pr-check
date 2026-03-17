(function () {
  'use strict';

  var DEALER_NAME = 'AutoMart';
  var DEALER_PHONE = '01234 567 890';

  var vehicles = [
    { id: 'V001', make: 'Toyota', model: 'Corolla', year: 2024, price: 22495, mileage: 12400, bodyType: 'Saloon', fuelType: 'Hybrid', transmission: 'Automatic', image: 'assets/vehicles/corolla.jpg' },
    { id: 'V002', make: 'Ford', model: 'Ranger', year: 2025, price: 38990, mileage: 0, bodyType: 'Pickup', fuelType: 'Diesel', transmission: 'Automatic', image: 'assets/vehicles/ranger.jpg' },
    { id: 'V003', make: 'BMW', model: '3 Series', year: 2023, price: 34900, mileage: 22100, bodyType: 'Saloon', fuelType: 'Petrol', transmission: 'Automatic', image: 'assets/vehicles/3series.jpg' },
    { id: 'V004', make: 'Honda', model: 'CR-V', year: 2024, price: 31750, mileage: 8900, bodyType: 'SUV', fuelType: 'Petrol', transmission: 'CVT', image: 'assets/vehicles/crv.jpg' },
    { id: 'V005', make: 'Tesla', model: 'Model 3', year: 2024, price: 38990, mileage: 5400, bodyType: 'Saloon', fuelType: 'Electric', transmission: 'Automatic', image: 'assets/vehicles/model3.jpg' },
    { id: 'V006', make: 'Toyota', model: 'RAV4', year: 2024, price: 33250, mileage: 15600, bodyType: 'SUV', fuelType: 'Hybrid', transmission: 'CVT', image: 'assets/vehicles/rav4.jpg' },
    { id: 'V007', make: 'Ford', model: 'Mustang', year: 2024, price: 45600, mileage: 3200, bodyType: 'Coupe', fuelType: 'Petrol', transmission: 'Manual', image: 'assets/vehicles/mustang.jpg' },
    { id: 'V008', make: 'Volkswagen', model: 'ID.4', year: 2024, price: 36900, mileage: 7200, bodyType: 'SUV', fuelType: 'Electric', transmission: 'Automatic', image: 'assets/vehicles/id4.jpg' },
    { id: 'V009', make: 'Mercedes-Benz', model: 'C-Class', year: 2023, price: 39800, mileage: 18500, bodyType: 'Saloon', fuelType: 'Petrol', transmission: 'Automatic', image: 'assets/vehicles/cclass.jpg' }
  ];

  function init() {
    document.getElementById('resultsCount').textContent = vehicles.length + ' vehicles';
    renderGrid();
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', closeModal);
  }

  function renderGrid() {
    var grid = document.getElementById('vehicleGrid');
    for (var i = 0; i < vehicles.length; i++) {
      grid.appendChild(buildCard(vehicles[i]));
    }
  }

  function buildCard(vehicle) {
    var card = document.createElement('div');
    card.className = 'vehicle-card';
    card.onclick = function () { showVehicleDetails(vehicle.id); };

    var img = document.createElement('img');
    img.src = vehicle.image;
    img.alt = vehicle.make + ' ' + vehicle.model;
    card.appendChild(img);

    var body = document.createElement('div');
    body.className = 'vehicle-card-body';

    var title = document.createElement('h3');
    title.textContent = vehicle.year + ' ' + vehicle.make + ' ' + vehicle.model;
    body.appendChild(title);

    var price = document.createElement('p');
    price.className = 'vehicle-price';
    price.textContent = fmtPrice(vehicle.price);
    body.appendChild(price);

    var meta = document.createElement('div');
    meta.className = 'vehicle-meta';
    [vehicle.mileage.toLocaleString() + ' mi', vehicle.fuelType, vehicle.transmission].forEach(function (text) {
      var span = document.createElement('span');
      span.textContent = text;
      meta.appendChild(span);
    });
    body.appendChild(meta);

    var btn = document.createElement('div');
    btn.className = 'view-details';
    btn.textContent = 'View Details';
    body.appendChild(btn);

    card.appendChild(body);
    return card;
  }

  function showVehicleDetails(vehicleId) {
    var data = null;
    for (var i = 0; i < vehicles.length; i++) {
      if (vehicles[i].id === vehicleId) {
        data = vehicles[i];
        break;
      }
    }
    if (!data) return;

    var container = document.getElementById('modalContent');
    container.innerHTML = '';

    var title = document.createElement('h2');
    title.className = 'modal-vehicle-title';
    title.textContent = data.year + ' ' + data.make + ' ' + data.model;
    container.appendChild(title);

    var price = document.createElement('p');
    price.className = 'modal-vehicle-price';
    price.textContent = fmtPrice(data.price);
    container.appendChild(price);

    var specs = document.createElement('div');
    specs.className = 'spec-grid';
    var specData = [
      ['Mileage', data.mileage.toLocaleString() + ' mi'],
      ['Fuel Type', data.fuelType],
      ['Transmission', data.transmission],
      ['Body', data.bodyType]
    ];
    for (var s = 0; s < specData.length; s++) {
      var item = document.createElement('div');
      item.className = 'spec-item';
      var lbl = document.createElement('span');
      lbl.className = 'spec-label';
      lbl.textContent = specData[s][0];
      var val = document.createElement('span');
      val.className = 'spec-value';
      val.textContent = specData[s][1];
      item.appendChild(lbl);
      item.appendChild(val);
      specs.appendChild(item);
    }
    container.appendChild(specs);

    var cta = document.createElement('div');
    cta.className = 'modal-cta';
    var callBtn = document.createElement('button');
    callBtn.className = 'btn-primary';
    callBtn.textContent = 'Call ' + DEALER_PHONE;
    callBtn.onclick = function () { window.location.href = 'tel:' + DEALER_PHONE; };
    cta.appendChild(callBtn);
    var tdBtn = document.createElement('button');
    tdBtn.className = 'btn-secondary';
    tdBtn.textContent = 'Book Test Drive';
    tdBtn.onclick = function () {
      alert('Test drive booking for ' + data.make + ' ' + data.model + ' coming soon!\nCall ' + DEALER_PHONE);
    };
    cta.appendChild(tdBtn);
    container.appendChild(cta);

    document.getElementById('vehicleModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('vehicleModal').style.display = 'none';
    document.body.style.overflow = '';
  }

  function fmtPrice(p) {
    return '£' + p.toLocaleString();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
