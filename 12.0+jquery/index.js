$("h1").addClass("big-title");
$("h1").text("jquery Library");
$("button").text("Dont' click me");

// addEventListener
$("input").keypress(function(event){
    colorchange(event.key);
})

function colorchange(key){
    if(key === "p"){
        $("h1").css("color", "purple")
    }
}

$(document).keypress(function(event){
    var letter = (event.key);
    // console.log("letter =" +letter);
    $("h1").text(letter);
})

$("h1").on("mouseover", function(){
    $("h1").css("color", "green");
});

$("h1").before("<button>New</button");
$("h1").prepend("<button>New</button>");