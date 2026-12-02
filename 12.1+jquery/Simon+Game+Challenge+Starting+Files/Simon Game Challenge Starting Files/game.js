var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];

function nextsequence(){
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    // animate button with random Number
    $("#"+randomChosenColour).fadeOut(100).fadeIn(100);
    playSound(randomChosenColour);
        
};

// to find which button is triggered
$(".btn").click(function(){
    // console.log($("this").attr("id"));
    var userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    // var userClick = userClickedPattern[userClickedPattern.length-1];
    // console.log(userClick);
    playSound(userChosenColour);
});

// to play sounds to the button clicked
function playSound(name){
    var sound = new Audio("sounds/"+name+".mp3");
    sound.play();
};
