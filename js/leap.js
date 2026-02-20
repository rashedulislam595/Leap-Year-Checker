document.getElementById("leap-btn").addEventListener("click", function () {
    const yearInput = document.getElementById("year-input");
    const year = yearInput.value;
    if (year === "") {
        alert("Write a checking year");
        return;
    }
    else if (year.length !== 4) {
        alert("Please provide a valid year")
        return;
    }

    // leap year condition
    const leap = isLeapYear(year);
    // parent 
    const parent = document.getElementById("result-fild");
    // child
    const result = document.createElement("div");
    if (leap === true) {
        console.log(' leap year')

        result.innerHTML = `
            <h2 class="text-[16px] bg-gray-300 rounded-lg text-violet-800 py-3">Is ${year} a leap year? --> <span class="  font-extrabold text-orange-600" >YES</span></h2>
        `;

        // append
        parent.appendChild(result);

    }
    else {
        result.innerHTML = `
            <h2 class="text-[16px] bg-gray-300 rounded-lg text-rose-900 py-3">Is ${year} a leap year? --> <span class="  font-extrabold text-red-800" >NO</span></h2>
        `;

        // append
        parent.appendChild(result);
    }

    // clear filed
    yearInput.value = "";
    parent.classList.remove("hidden")
})

function isLeapYear(year) {
    if (year % 100 !== 0 && year % 4 === 0) {
        // console.log(" is leap year")
        return true
    }
    else if (year % 400 === 0) {
        // console.log(" is leap year");
        return true
    }
    else {
        // console.log(" is not leap year ")
        return false
    }
}