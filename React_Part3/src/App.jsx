

// function App() {
//      return <div style={{background:"#dfe6e9",height:"100vh"}}>
//      {/* <ToggleMessage></ToggleMessage> */}
//      <div style={{display:"flex",justifyContent:"center"}}>
//      <div>
//         <div>
//         <PostComponent
//            name={"harkirat"}
//            subtitle={"20 followers"}
//            time={"2m ago"}
//            description={"want to know how to win big? check out how these folks won $5000 in bounties"}></PostComponent>
//         </div><br/>
//         <div>
//         <PostComponent></PostComponent>
//         </div> <br/>
//         <div>
//         <PostComponent></PostComponent>
//         </div>
//         {/* <div> <br/>
//         <ProfileCard></ProfileCard>
//         </div> */}
//      </div>
     
//      </div>
//      </div>
// }

const style = {
    width : 200 , backgroundColor : "white" , borderRadius : 10 , borderColor : "gray" , borderWidth : 1, padding : 20
}

//   const ToggleMessage=()=>{
//     const [isVisisble,setIsVisible]=useState(false);

//     return (
//         <div>
//             <button onClick={()=>setIsVisible(!isVisisble)}>Toggle Message</button>
//             {isVisisble && <p>this msg is cinditionally rendered</p>}
//         </div>
//     );
//   };

export function PostComponent()
{
    return <div style = {style}>
        <div style = {{display : "flex"}}>
            <img src = {""} style = {{height : 30 , width : 30 ,
            borderRadius : 20}} />
            <div style = {{fontSize : 10 , marginLeft : 10}}>
                <b>
                    100X DEVS
                </b>
                <div>10,345 followers</div>
                <div>15m</div>
            </div>

        </div>
        <div style = {{fontSize : 12}}>
           want to learn something new
        </div>
    </div>
}

//  function ProfileCard(){
//     return <div style={{backgroundColor:"grey", height:200,width:250,borderRadius:5}}>
//         <div style={{backgroundColor:"green",height:50,borderRadius:5}}></div>
//         <div>
//             <img src={"https://in.images.search.yahoo.com/images/view;_ylt=AwrPpkxmvZBndE8mmO.9HAx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkA2ZlMzZkOGNiNjAxZmIzYzhmYmRiNzMzMzBkMDFkYzEyBGdwb3MDMTM4BGl0A2Jpbmc-?back=https%3A%2F%2Fin.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Dal%2Bpacin%26type%3DE211IN1589G0%26fr%3Dmcafee%26fr2%3Dpiv-web%26nost%3D1%26tab%3Dorganic%26ri%3D138&w=1024&h=768&imgurl=4.bp.blogspot.com%2F-rDoJDyheHus%2FTzf0Wj93qLI%2FAAAAAAAAEAg%2FU-AouOQozik%2Fs1600%2FAl%2BPacino.jpg&rurl=http%3A%2F%2Fwww.theaceblackblog.com%2F2012%2F02%2Fmovies-of-al-pacino.html&size=132KB&p=al+pacin&oid=fe36d8cb601fb3c8fbdb73330d01dc12&fr2=piv-web&fr=mcafee&tt=The+Movies+of+Al+Pacino+%7C+The+Ace+Black+Blog&b=121&ni=21&no=138&ts=&tab=organic&sigr=MLoWkesR5FvR&sigb=_sT3kxi5EstO&sigi=UAaacM7iiPUk&sigt=zOfSuuOXCLPK&.crumb=XT0QwfgT4xm&fr=mcafee&fr2=piv-web&type=E211IN1589G0"}
//              style={{borderRadius:5}}></img>
//         </div>
//     </div>
//  }


// export default App
