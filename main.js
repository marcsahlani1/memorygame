let image1 = null;
let image2 = null;
let tour = 0;
let score1 = 0;
let score2 = 0;
let clickedFromTable1 = null;
let difficulty = 0;
let computerchoice = null;
let randomIndex1 = null;
let randomIndex2 = null;
let clickedFromTable1Id = null;
let clickedFromTable1Index = null;
let clickedFromTable2Id = null;
let clickedFromTable2Index = null;
let available1 = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24];
let available2 = [25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49];


function computerTurn(){
    if(tour % 2 == 1){
        setTimeout(function(){
            //computerchoice = Math.floor(Math.random() * (24  + 1));
            randomIndex1 = Math.floor(Math.random() * available1.length);
            $("#table1 #cell" + available1[randomIndex1]).trigger('click');
        },800);
        setTimeout(function(){
          //  computerchoice = Math.floor(Math.random() * (49 - 25  + 1)) + 25;
            randomIndex2 = Math.floor(Math.random() * available2.length);
            $("#table2 #cell" + available2[randomIndex2]).trigger('click');
        },1600);

    }
}
       
            
       
     

$(document).ready(function(){

    difficulty = $(".popup input[name='difficulty']:checked").val();

    $("#score1").html(score1);
    $("#score2").html(score2);
    $("#whoplays").html("Player 1 plays");

    //WHEN THE USER CLICKS ON THE 1ST TABLE
    $("#table1 div").click(function(){

        // SAVE THE CLICKED ITEM IN THE 1ST TABLE FOR LATER IF IT MATCHES WITH 2ND TABLE
        clickedFromTable1 = $(this);

        // CAN'T CLICK ANYMORE ON TABLE 1
        $("#table1").css("pointer-events","none");
        $(this).find("img").css("visibility","visible");
        image1 = $(this).find("img").attr("src");
        console.log(image1);
        //CAN NOW CLICK TABLE 2
        $("#table2").css("pointer-events","auto");
    
    });

    // WHEN THE USER CLICK ON TABLE 2
    $("#table2 div").click(function(){

        // CAN'T CLICK ANYMORE ON TABLE 2
        $("#table2").css("pointer-events","none");
        $(this).find("img").css("visibility","visible");
        image2 = $(this).find("img").attr("src");
        console.log(image2);

        if(image1 === image2){
            if(tour % 2 === 0){
                score1++;
                // UPDATE SCORE IN HTML
                $("#score1").html(score1);
            }
            else{
                score2++;
                // UPDATE SCORE IN HTML
                $("#score2").html(score2);
                
                }
            if(difficulty != 0){
                let id2 = $(this).attr("id");
                clickedFromTable2Id = parseInt(id2.slice(4),10);
                clickedFromTable2Index = available2.indexOf(clickedFromTable2Id);
                available2.splice(clickedFromTable2Index,1);
                let id1 = clickedFromTable1.attr("id");
                clickedFromTable1Id = parseInt(id1.slice(4), 10);
                clickedFromTable1Index = available1.indexOf(clickedFromTable1Id);
                available1.splice(clickedFromTable1Index,1);
                
            }
            // CORRECT CLASS MAKES THE IMAGES PERMANENTLY VISIBLE, GIVE THE CLASS TO BOTH IMAGES FROM THE 2 TABLES
            $(this).addClass("correct");
            clickedFromTable1.addClass("correct");
            clickedFromTable1 = null;
            
            console.log("Zabatit");
            //AFTER FINISHING FROM TABLE 2 WE CAN CLICK TABLE 1 AGAIN
            setTimeout(function(){
                $("#table1").css("pointer-events","auto");
                if(tour % 2 === 0){
                    $("#whoplays").html("Player 1 plays");
                }
                else{
                    $("#whoplays").html("Player 2 plays");
                    if(difficulty != 0){
                        computerTurn();
                    }
                }
            },2000);
            if(score1 + score2 === 25){
                if(score1 > score2){
                    alert("Player 1 Won !");
                }
                else{
                    alert("Player 2 Won !");
                }
            }

        }
        else{
            clickedFromTable1 = null; 
            tour++;
            setTimeout(function(){
                
                // HIDE IMAGES THAT ARE NOT OF THE CORRECT CLASS
                $(".table div:not(.correct)").find("img").css("visibility","hidden");
                $("#table1").css("pointer-events","auto");
                
                console.log(tour);
                console.log("ma zabatit");

                if(tour % 2 === 0){
                    $("#whoplays").html("Player 1 plays");
                }
                else{
                    $("#whoplays").html("Player 2 plays");
                    if(difficulty != 0){
                        computerTurn();
                    }
                }

            }, 2000);
                            
        }
            
    });

    $(".popup input[name='difficulty']").on("change", function() {

        difficulty = parseFloat($(this).val());
        $(".popup").css("display", "none");
    });

    



});