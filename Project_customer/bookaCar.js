
document.addEventListener("DOMContentLoaded", function () {

    // Search Cars
    let search = document.getElementById("search");
    let carType = document.getElementById("CarType");
    let searchButton = document.querySelector(".search-btn");
    let cars = document.querySelectorAll(".car-table td");

    searchButton.addEventListener("click", function () {

        let searchText = search.value.toLowerCase();
        let selectedType = carType.value.toLowerCase();

        let matchedCars = [];

        for (let i = 0; i < cars.length; i++) {

            let carInformation = cars[i].innerHTML.toLowerCase();

            if (carInformation.indexOf(searchText) != -1 &&
                carInformation.indexOf(selectedType) != -1) {

                matchedCars.push(cars[i].innerHTML);

            }
        }

        if (matchedCars.length > 0) {
            alert("Matching cars found: " + matchedCars.length);
        }
        else {
            alert("No matching cars found.");
        }

    });

function searchCars() {

    let search = document.getElementById("search").value.toLowerCase();
    let carType = document.getElementById("CarType").value.toLowerCase();

    let cars = document.querySelectorAll(".car-table td");

    let matchedCars = [];

    for (let i = 0; i < cars.length; i++) {

        let carInformation = cars[i].innerHTML.toLowerCase();

        if (carInformation.indexOf(search) != -1 &&
            carInformation.indexOf(carType) != -1) {

            matchedCars.push(cars[i].innerHTML);

        }
    }

    if (matchedCars.length > 0) {
        alert("Matching cars found: " + matchedCars.length);
    }
    else {
        alert("No matching cars found.");
    }

    return false;
}

});
