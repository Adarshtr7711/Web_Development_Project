var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];

function nextsequence(){
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    // animate button with random Number
    $("#"+randomChosenColour).fadeOut(100).fadeIn(100);

        var sound = new Audio("sounds/"+randomChosenColour+".mp3");
    
}
nextsequence();

// to find which button is triggered
$(".btn").click(function(){
    // console.log($("this").attr("id"));
    var userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    console.log(userClickedPattern);
})