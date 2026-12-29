app.controller("heroCtrl", function ($scope, $http) {
    $scope.addClicked = function () {
        $scope.activeSection = 'upsert';
    }

    $scope.resetUpsertForm = function () {
        $scope.heroId = null;
    }

    $scope.getHeroesData = function () {
        $http.get("https://localhost:7175/api/Hero")
            .then(function (response) {
                $scope.heroesData = response.data;
            }, function (error) {
                console.error("Failed to fetch heroes:", error);
                $scope.heroesData = [];
            });
    }

    $scope.getRolesData = function () {
        $http.get("https://localhost:7175/api/Role")
            .then(function (response) {
                $scope.rolesData = response.data;
            }, function (error) {
                console.error("Failed to fetch roles:", error);
                $scope.rolesData = [];
            });
    }

    $scope.getRoleNames = function (hero) {
        if (!hero.roles || !hero.roles.length) return '';
        return hero.roles.map(function (r) { return r.heroRole; }).join(' / ');
    };

    $scope.updateClicked = function (id, name, description, roles) {
        $scope.heroId = id;

        $scope.activeSection = 'upsert';
    }

    $scope.cancelClicked = function () {
        $scope.resetUpsertForm();
        $scope.activeSection = 'search';
    }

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
    $scope.rolesData = [];
    $scope.getRolesData();

    $scope.highlightNavigation();

    $scope.activeSection = "search";

    $scope.heroId = null;
});