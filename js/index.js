$(function(){

    $(".main>li").mouseover(function(){
        $(".sub>ul").stop().slideDown();

    })
    $(".main>li").mouseleave(function(){
        $(".sub>ul").stop().slideUp();
    })

    //sliding();

    $(".tab>li").on("click",function(){
        $(".tab>li>a").removeClass("on-click");

        $(this).children("a").addClass("on-click");

        $(".contents>div").css('display','none');
        console.log($(this).children("a").attr('href')); // notice

        $($(this).children("a").attr('href')).css('display','block');
    })

    $("#notice>ol>li:first").on("click",function(){
        $("#layer-wrap").addClass("active");
    })
    $(".close").on("click",function(){
        $("#layer-wrap").removeClass("active")
    })

})
