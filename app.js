// 1. Define the Angular module
var app = angular.module('RealTimeApp', []);

// 2. Define the Controller and inject the $http and $interval services
app.controller('DataController', ['$scope', '$http', '$interval', function($scope, $http, $interval) {
    
    // Initial data state
    $scope.dataFeed = [];
    $scope.lastUpdated = null;
    $scope.apiURL = 'http://localhost:3000/api/status/latest'; // *YOUR BACKEND API URL*

    // 3. Function to fetch data from the REST API
    $scope.fetchData = function() {
        console.log("Fetching data from API...");
        
        // *$http.get is the ONLY connection between AngularJS and the server/SQL data*
        $http.get($scope.apiURL)
            .then(function(response) {
                // Success callback: update the scope variables
                $scope.dataFeed = response.data; // Assuming API returns an array of objects
                $scope.lastUpdated = new Date();
                console.log("Data loaded successfully.");
            }, function(error) {
                // Error callback: handle API errors
                console.error("Error fetching data:", error);
                // Optionally clear data or show an error message to the user
                $scope.dataFeed = [{id: 'ERROR', status: 'Failed to connect to API.', timestamp: new Date()}];
            });
    };

    // 4. Initial call to populate the table on page load
    $scope.fetchData();

    // 5. *Real-Time Running Condition: Polling*
    // This simulates real-time by automatically refreshing the data every 5 seconds.
    // *Note:* For true real-time, use WebSockets (e.g., Socket.IO)
    $interval($scope.fetchData, 5000); // Calls fetchData every 5000 milliseconds (5 seconds)
}]);