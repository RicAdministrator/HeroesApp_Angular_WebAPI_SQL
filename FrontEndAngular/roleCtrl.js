app.controller("roleCtrl", function ($scope, $http) {
    $scope.getRolesData = function () {
        $http.get("https://localhost:7175/api/Role")
            .then(function (response) {
                $scope.rolesData = response.data;
            }, function (error) {
                console.error("Failed to fetch roles:", error);
                $scope.rolesData = [];
            });
    }

    $scope.addClicked = function () {
        $scope.activeSection = 'upsert';
    }

    $scope.cancelClicked = function () {
        $scope.resetUpsertForm();
        $scope.activeSection = 'search';
    }

    $scope.updateClicked = function (id, heroRole, primaryFunction, keyAttributes) {
        $scope.roleId = id;
        $scope.heroRoleModel = heroRole;
        $scope.imageFileModel = null;
        $scope.primaryFunctionModel = primaryFunction;
        $scope.keyAttributesModel = keyAttributes;

        $scope.activeSection = 'upsert';
    }

    $scope.resetUpsertForm = function () {
        $scope.roleId = null;

        $scope.heroRoleModel = "";
        $scope.primaryFunctionModel = "";
        $scope.keyAttributesModel = "";
        $scope.imageFileModel = null;
        var imageFileInput = document.getElementById("txtImageFile");
        if (imageFileInput) imageFileInput.value = "";
    }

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

    $scope.rolesData = [];
    $scope.getRolesData();

    $scope.highlightNavigation();

    $scope.activeSection = "search";

    $scope.heroRoleModel = "";
    $scope.imageFileModel = null;
    $scope.primaryFunctionModel = "";
    $scope.keyAttributesModel = "";

    $scope.roleId = null;
});