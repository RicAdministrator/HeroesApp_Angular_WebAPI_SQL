app.controller("heroCtrl", function ($scope, $http) {
    $scope.highlightNavigation = function () {
        const navHeroes = document.getElementById("navHeroes");
        if (navHeroes) navHeroes.classList.add("w3-blue");

        const navHeroesSmall = document.getElementById("navHeroesSmall");
        if (navHeroesSmall) navHeroesSmall.classList.add("w3-blue");

        const navRoles = document.getElementById("navRoles");
        if (navRoles) navRoles.classList.remove("w3-blue");

        const navRolesSmall = document.getElementById("navRolesSmall");
        if (navRolesSmall) navRolesSmall.classList.remove("w3-blue");
    }

    $scope.highlightNavigation();
});