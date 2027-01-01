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

    $scope.imageFileSelected = function (file) {
        $scope.$apply(function () {
            $scope.imageFileModel = file || null;
        });
    };

    $scope.addClicked = function () {
        $scope.resetSearchMessages();
        $scope.activeSection = 'upsert';
    }

    $scope.cancelClicked = function () {
        $scope.resetUpsertForm();
        $scope.activeSection = 'search';
    }

    $scope.updateClicked = function (id, heroRole, primaryFunction, keyAttributes) {
        $scope.resetSearchMessages();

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

        $scope.saveErrors = "";
    }

    $scope.saveClicked = function () {
        if ($scope.heroRoleModel === "") {
            $scope.saveErrors = "Role is required.";
            return;
        }

        $scope.getRolesData();
        const duplicateRole = $scope.rolesData.filter(role => role.heroRole.toLowerCase() === $scope.heroRoleModel.trim().toLowerCase() && role.id !== $scope.roleId);
        if (duplicateRole.length > 0) {
            $scope.saveErrors = "Role already exists.";
            return;
        }

        const roleData = new FormData();
        roleData.append("heroRole", $scope.heroRoleModel.trim());
        roleData.append("primaryFunction", $scope.primaryFunctionModel.trim());
        roleData.append("keyAttributes", $scope.keyAttributesModel.trim());
        if ($scope.imageFileModel) {
            roleData.append("imageFile", $scope.imageFileModel);
        }

        const requestConfig = {
            transformRequest: angular.identity,
            headers: { "Content-Type": undefined }
        };

        if ($scope.roleId) {
            // Update existing role

        } else {
            // Add new role
            $http.post("https://localhost:7175/api/Role", roleData, requestConfig)
                .then(function (response) {
                    $scope.successMsg = "Role added successfully!";
                    $scope.resetUpsertForm();
                    $scope.activeSection = 'search';
                    // Refresh roles data
                    return $http.get("https://localhost:7175/api/Role");
                })
                .then(function (response) {
                    $scope.rolesData = response.data;
                })
                .catch(function (error) {
                    console.error("Failed to add role:", error);
                    alert("Error adding role.");
                });
        }
    }

    $scope.resetSearchMessages = function () {
        $scope.successMsg = "";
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

    $scope.saveErrors = "";
    $scope.successMsg = "";
});