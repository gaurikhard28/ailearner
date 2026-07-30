export default function Badge({

label,

background,

color

}){

return(

<span

style={{

background,

color,

padding:"3px 10px",

borderRadius:20,

fontSize:11,

fontWeight:600

}}

>

{label}

</span>

)

}s