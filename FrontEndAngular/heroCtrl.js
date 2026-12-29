app.controller("heroCtrl", function ($scope, $http) {
    $scope.getHeroesData = function () {
        $http.get("https://localhost:7175/api/Hero")
            .then(function (response) {
                $scope.heroesData = response.data;
            }, function (error) {
                console.error("Failed to fetch heroes:", error);
                $scope.heroesData = [];
            });
    }

    $scope.getRoleNames = function (hero) {
        if (!hero.roles || !hero.roles.length) return '';
        return hero.roles.map(function (r) { return r.heroRole; }).join(' / ');
    };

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

    $scope.heroesData = [];
    $scope.getHeroesData();

    $scope.highlightNavigation();
});