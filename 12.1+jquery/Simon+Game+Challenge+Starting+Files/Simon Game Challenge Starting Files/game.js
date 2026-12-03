var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var level = 0;
var started = false;

function nextsequence(){
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level "+level);
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    // animate button with random Number
    setTimeout(function(){
        $("#"+randomChosenColour).fadeOut(100).fadeIn(100);
    }, 1000);
    
    
    
    playSound(randomChosenColour);

};

// button clicked by the user
$(".btn").click(function(){
    // console.log($("this").attr("id"));
    var userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);

    checkAnswers(userClickedPattern.length-1);
    // var userClick = userClickedPattern[userClickedPattern.length-1];
    // console.log(userClick);
    playSound(userChosenColour);
    animatePress(userChosenColour);
});

// to play sounds to the button clicked
function playSound(name){
    var sound = new Audio("sounds/"+name+".mp3");
    sound.play();
};

// animate user button clicks
function animatePress(currentColour){
    // adding class
    $("#"+currentColour).addClass("pressed");

    // removeing class
    setTimeout(function(){
        $("#"+currentColour).removeClass("pressed");
    },100);

    
}

// first time keypress
  $(document).keypress(function(){
    if(!started){
        nextsequence();
        $("#level-title").text("Level "+level);
        started = true;
}
});


// to check the answers by compairing gamePattern and userChosenPattern
function checkAnswers(currentLevel){
    // var isEqual = gamePattern.length === userClickedPattern.length &&
    //                 gamePattern.every((value, index) => value === userClickedPattern[index]);

    if(gamePattern[currentLevel] === userClickedPattern[currentLevel]){
        console.log("success");
        if(gamePattern.length === userClickedPattern.length){
            setTimeout(function(){
                nextsequence();
            }, 1000);
        }
    }
    else{
        console.log("wrong");
        // if any wrong answers play wrong.mp3 sound
        playSound("wrong");

        // if any wrong answers change the background colour to red by adding game-over class
        $("body").addClass("game-over");
        // removing the class game-over after 200ms
        setTimeout(function(){
            $("body").removeClass("game-over");
        }, 200);
        // if wrong change the title of h1
        $("#level-title").text("Game Over, Press any key to Restart");

        // restart the game if the user clicked wrong answer
        startOver();
    }
    }

    // restart the game if the user clicked wrong answer
    function startOver(){
        level = 0;
        gamePattern = [];
        started = false;
    }