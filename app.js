var app = angular.module("movieApp", ["ngRoute"]);

app.config(function ($routeProvider) {

    $routeProvider

    .when("/", {
        templateUrl: "home.html"
    })

    .when("/movies", {
        templateUrl: "movies.html",
        controller: "MovieController"
    })

    .otherwise({
        redirectTo: "/"
    });

});

app.service("MovieService", function ($http) {

    this.getMovies = function () {
        return $http.get("movies.json");
    };

});

app.controller("MovieController", function ($scope, MovieService) {

    $scope.movies = [];
    $scope.selectedMovie = null;

    MovieService.getMovies().then(function (response) {
        $scope.movies = response.data;
    });

    $scope.addMovie = function () {

        if (!$scope.newMovie || !$scope.newMovie.title) return;

        $scope.movies.push({
            title: $scope.newMovie.title,
            poster: $scope.newMovie.poster,
            rating: $scope.newMovie.rating,
            review: $scope.newMovie.review
        });

        $scope.newMovie = {};
    };

    $scope.deleteMovie = function (index) {
        $scope.movies.splice(index, 1);
    };

    $scope.selectMovie = function (movie) {
        $scope.selectedMovie = movie;
    };

});