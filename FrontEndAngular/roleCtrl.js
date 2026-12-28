app.controller("roleCtrl", function ($scope, $http) {
    $scope.highlightNavigation = function () {
        const navHeroes = document.getElementById("navHeroes");
        if (navHeroes) navHeroes.classList.remove("w3-blue");

        const navHeroesSmall = document.getElementById("navHeroesSmall");
        if (navHeroesSmall) navHeroesSmall.classList.remove("w3-blue");

        const navRoles = document.getElementById("navRoles");
        if (navRoles) navRoles.classList.add("w3-blue");

        const navRolesSmall = document.getElementById("navRolesSmall");
        if (navRolesSmall) navRolesSmall.classList.add("w3-blue");
    }

    $scope.highlightNavigation();
});