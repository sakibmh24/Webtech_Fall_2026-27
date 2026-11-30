
document.addEventListener("DOMContentLoaded", function () {

    let searchButton = document.querySelector(".search-btn");

    if (searchButton) {
        searchButton.addEventListener("click", function () {

            searchCars();

        });
    }

});


// Main Function
function searchCars() {

    let searchText = document.getElementById("search").value.toLowerCase();

    let selectedType = document.getElementById("CarType").value.toLowerCase();

    let cars = document.querySelectorAll(".car-table td");

    let matchedCars = [];

    // Check all cars
    for (let i = 0; i < cars.length; i++) {

        let carInformation = cars[i].innerHTML.toLowerCase();

        if (carInformation.indexOf(searchText) != -1 &&
            carInformation.indexOf(selectedType) != -1) {

            matchedCars.push(cars[i].innerHTML);

        }
    }

    // Display Result
    if (matchedCars.length > 0) {

        alert("Matching cars found: " + matchedCars.length);

    }
    else {

        alert("No matching cars found.");

    }

}
