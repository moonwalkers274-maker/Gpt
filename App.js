import React, {useEffect, useRef, useState} from "react";
import {
  SafeAreaView, View, Text, StyleSheet, Pressable, ScrollView,
  StatusBar, Animated, Dimensions, Platform
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const {width} = Dimensions.get("window");

const REWARDS = [5, 10, 20, 50, 100, 200, 500, 1000];

const COLORS = {
  bg: "#0d102d",
  panel: "#171a43",
  panel2: "#202452",
  white: "#f7f8ff",
  muted: "#a9aecb",
  cyan: "#39d8f4",
  green: "#52e3b1",
  purple: "#6d3bd4",
  orange: "#ff8b5c",
};

function Button({children, onPress, secondary=false, disabled=false}) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={({pressed}) => [
      styles.button,
      secondary && styles.secondaryButton,
      disabled && {opacity:.45},
      pressed && {transform:[{scale:.98}]}
    ]}>
      <Text style={[styles.buttonText, secondary && styles.secondaryText]}>{children}</Text>
    </Pressable>
  );
}

function Header({title, onBack}) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>
      ) : <View style={{width:52}}/>}
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={{width:52}}/>
    </View>
  );
}

function InviteScreen({onAccept}) {
  return (
    <LinearGradient colors={["#0a2a5f","#2c2675","#7935a5"]} style={styles.invite}>
      <StatusBar barStyle="light-content" />
      <View style={styles.inviteTop}>
        <View style={styles.avatar}><Text style={styles.avatarText}>D</Text></View>
        <Text style={styles.invitesYou}>invites you to join</Text>
      </View>
      <View style={styles.inviteBottom}>
        <Button onPress={onAccept}>Accept Invite</Button>
        <View style={styles.storeRow}>
          <View style={styles.store}><Text style={styles.apple}>●</Text><View><Text style={styles.small}>Download on the</Text><Text style={styles.storeText}>App Store</Text></View></View>
          <View style={styles.store}><Text style={styles.play}>▶</Text><View><Text style={styles.small}>GET IT ON</Text><Text style={styles.storeText}>Google play</Text></View></View>
        </View>
        <View style={styles.ratingRow}><Text>4.6   ★ ★ ★ ★ ★</Text><Text>4.4   ★ ★ ★ ★ ☆</Text></View>
      </View>
    </LinearGradient>
  );
}

function RewardCard({amount, onPress}) {
  return (
    <Pressable onPress={onPress} style={({pressed}) => [styles.rewardCard, pressed && {opacity:.8}]}>
      <View style={styles.check}><Text style={styles.checkText}>✓</Text></View>
      <LinearGradient colors={["#5ce3a9","#29c9f0"]} style={styles.rewardRing}>
        <View style={styles.rewardInner}><Text style={styles.amount}>${amount}</Text></View>
      </LinearGradient>
      <Text style={styles.rewardCopy}>Awesome job! This{"\n"}reward is available to{"\n"}redeem now</Text>
    </Pressable>
  );
}

function RewardsScreen({onBack, onChoose}) {
  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Cash Rewards" onBack={onBack}/>
      <ScrollView contentContainerStyle={styles.rewardsGrid} showsVerticalScrollIndicator={false}>
        {REWARDS.map(v => <RewardCard key={v} amount={v} onPress={() => onChoose(v)} />)}
        <View style={styles.highestTitle}><Text style={styles.highestText}>Your Highest Reward</Text></View>
        <View style={styles.highestCard}>
          <View style={styles.coin}><Text style={styles.coinText}>USD{"\n"}200</Text></View>
          <View style={{flex:1}}>
            <Text style={styles.highestCopy}>Great job! Invite more{"\n"}people to unlock your{"\n"}next reward.</Text>
            <Pressable onPress={onBack} style={styles.inviteMore}><Text style={styles.inviteMoreText}>Invite more</Text></Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ClaimScreen({amount, invites, tokens, onBack, onContinue}) {
  const inviteCost = 833;
  const tokenCost = amount === 100 ? 33320 : Math.round(amount * 333.2);
  return (
    <SafeAreaView style={styles.safe}>
      <Header onBack={onBack} />
      <ScrollView contentContainerStyle={styles.claimScroll}>
        <View style={styles.claimPanel}>
          <Text style={styles.claimTitle}>Claim Your Reward</Text>
          <Text style={styles.claimAmount}>${amount}<Text style={styles.usd}> USD</Text></Text>
          <View style={styles.costCard}>
            <View style={styles.down}><Text style={styles.downText}>▼</Text></View>
            <View style={{flex:1}}><Text style={styles.costLabel}>Invites</Text><Text style={styles.balanceAfter}>Balance after claim</Text></View>
            <View><Text style={styles.costValue}>− {inviteCost}</Text><Text style={styles.balanceValue}>{(invites-inviteCost).toLocaleString()}</Text></View>
          </View>
          <View style={styles.costCard}>
            <View style={styles.down}><Text style={styles.downText}>▼</Text></View>
            <View style={{flex:1}}><Text style={styles.costLabel}>S</Text><Text style={styles.balanceAfter}>Balance after claim</Text></View>
            <View><Text style={styles.costValue}>− S {tokenCost.toLocaleString()}</Text><Text style={styles.balanceValue}>S {(tokens-tokenCost).toLocaleString(undefined,{minimumFractionDigits:2})}</Text></View>
          </View>
          <Text style={styles.warning}>{inviteCost.toLocaleString()} invites and {tokenCost.toLocaleString()} S will be subtracted from your balance. You won't be able to use them later. <Text style={{textDecorationLine:"underline"}}>Learn more</Text></Text>
        </View>
        <Button onPress={() => onContinue(inviteCost, tokenCost)}>Accept & Continue</Button>
      </ScrollView>
    </SafeAreaView>
  );
}

function RedeemingScreen({onFinished}) {
  const spin = useRef(new Animated.Value(0)).current;
  const [phase,setPhase] = useState(0);
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(spin,{toValue:1,duration:700,useNativeDriver:true}),
        Animated.timing(spin,{toValue:0,duration:700,useNativeDriver:true})
      ])
    ).start();
    const t1=setTimeout(()=>setPhase(1),1200);
    const t2=setTimeout(()=>setPhase(2),2800);
    const t3=setTimeout(onFinished,4000);
    return ()=>{clearTimeout(t1);clearTimeout(t2);clearTimeout(t3)};
  },[]);
  const scale=spin.interpolate({inputRange:[0,1],outputRange:[.9,1.1]});
  return (
    <SafeAreaView style={styles.safe}>
      <Header onBack={()=>{}} />
      <View style={styles.redeem}>
        <View style={styles.redeemPanel}>
          <Text style={styles.claimTitle}>Claim Your Reward</Text>
          <Text style={styles.claimAmount}>$100<Text style={styles.usd}> USD</Text></Text>
          <View style={styles.costCard}><View style={styles.down}><Text style={styles.downText}>▼</Text></View><View style={{flex:1}}><Text style={styles.costLabel}>Invites</Text><Text style={styles.balanceAfter}>Balance after claim</Text></View><View><Text style={styles.costValue}>− 833</Text><Text style={styles.balanceValue}>19,766</Text></View></View>
          <View style={styles.costCard}><View style={styles.down}><Text style={styles.downText}>▼</Text></View><View style={{flex:1}}><Text style={styles.costLabel}>S</Text><Text style={styles.balanceAfter}>Balance after claim</Text></View><View><Text style={styles.costValue}>− S {phase===2 ? "4,165" : "33,320"}</Text><Text style={styles.balanceValue}>S {phase===2 ? "786,578.07" : "790,743.07"}</Text></View></View>
          <Text style={styles.warning}>833 invites and {phase===2 ? "4,165" : "33,320"} S will be processed.</Text>
          <View style={styles.animationArea}>
            <Animated.View style={[styles.person, {transform:[{scale}]}]}><View style={styles.head}/><View style={styles.body}/></Animated.View>
            <Text style={styles.redeemStatus}>{phase===0 ? "Confirm purchase" : phase===1 ? "Redeeming with your invites" : "Finalizing purchase…"}</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

function SuccessScreen({onRestart}) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.success}>
        <View style={styles.successCircle}><Text style={styles.successCheck}>✓</Text></View>
        <Text style={styles.successText}>Purchase successful!</Text>
        <Text style={styles.successSub}>Your $100 reward has been redeemed.</Text>
        <Button onPress={onRestart}>Start Again</Button>
      </View>
    </SafeAreaView>
  );
}

export default function App(){
  const [screen,setScreen] = useState("invite");
  const [reward,setReward] = useState(100);
  const [invites,setInvites] = useState(20599);
  const [tokens,setTokens] = useState(824063.07);
  const [pending,setPending] = useState({invite:0,token:0});

  const chooseReward = (amount) => { setReward(amount); setScreen("claim"); };
  const continueClaim = (inviteCost, tokenCost) => {
    setPending({invite:inviteCost, token:tokenCost});
    setScreen("redeeming");
  };
  const finish = () => {
    setInvites(v=>v-pending.invite);
    setTokens(v=>v-pending.token);
    setScreen("success");
  };
  const restart = () => {
    setInvites(20599); setTokens(824063.07); setScreen("invite");
  };

  if(screen==="invite") return <InviteScreen onAccept={()=>setScreen("rewards")}/>;
  if(screen==="rewards") return <RewardsScreen onBack={()=>setScreen("invite")} onChoose={chooseReward}/>;
  if(screen==="claim") return <ClaimScreen amount={reward} invites={invites} tokens={tokens} onBack={()=>setScreen("rewards")} onContinue={continueClaim}/>;
  if(screen==="redeeming") return <RedeemingScreen onFinished={finish}/>;
  return <SuccessScreen onRestart={restart}/>;
}

const styles=StyleSheet.create({
  safe:{flex:1,backgroundColor:COLORS.bg},
  invite:{flex:1,paddingHorizontal:28,paddingTop:70,paddingBottom:40,justifyContent:"space-between"},
  inviteTop:{alignItems:"center",marginTop:80},
  avatar:{width:190,height:190,borderRadius:95,borderWidth:2,borderColor:"#f0effa",alignItems:"center",justifyContent:"center"},
  avatarText:{fontSize:78,fontWeight:"300",color:"#fff"},
  invitesYou:{fontSize:25,color:"#fff",marginTop:100},
  inviteBottom:{alignItems:"center"},
  storeRow:{flexDirection:"row",gap:16,marginTop:50},
  store:{backgroundColor:"rgba(255,255,255,.24)",borderRadius:10,paddingVertical:12,paddingHorizontal:16,flexDirection:"row",alignItems:"center",width:170},
  apple:{fontSize:27,color:"#fff",marginRight:12}, play:{fontSize:27,color:"#fff",marginRight:12},
  small:{fontSize:10,color:"#fff"},storeText:{fontSize:17,color:"#fff",fontWeight:"600"},
  ratingRow:{width:"100%",justifyContent:"space-between",flexDirection:"row",color:"#fff",marginTop:16,fontSize:14},
  header:{height:90,paddingHorizontal:16,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  headerTitle:{color:COLORS.white,fontSize:28,fontWeight:"800"},
  backButton:{width:52,height:52,borderRadius:17,backgroundColor:"#676b83",alignItems:"center",justifyContent:"center"},
  backText:{color:"#fff",fontSize:44,lineHeight:46,fontWeight:"200",marginTop:-6},
  button:{height:62,borderRadius:22;backgroundColor:"#fff",alignItems:"center",justifyContent:"center",width:"100%"},
  buttonText:{fontSize:21,color:"#102a53",fontWeight:"700"},
  secondaryButton:{backgroundColor:"#626681"},secondaryText:{color:"#fff"},
  rewardsGrid:{padding:18,paddingBottom:40,flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between"},
  rewardCard:{width:"48%",backgroundColor:"#15183d",borderRadius:25,padding:22,alignItems:"center",marginBottom:16,minHeight:265,position:"relative"},
  check:{position:"absolute",right:18,top:18,width:34,height:34,borderRadius:17,backgroundColor:COLORS.cyan,alignItems:"center",justifyContent:"center",zIndex:2},
  checkText:{fontSize:22,color:"#08233d",fontWeight:"900"},
  rewardRing:{width:145,height:145,borderRadius:73,alignItems:"center",justifyContent:"center",marginTop:12},
  rewardInner:{width:120,height:120,borderRadius:60,backgroundColor:"#24415b",alignItems:"center",justifyContent:"center"},
  amount:{fontSize:32,color:"#fff",fontWeight:"800"},
  rewardCopy:{color:"#fff",fontSize:17,fontWeight:"700",textAlign:"center",lineHeight:25,marginTop:18},
  highestTitle:{width:"100%",marginTop:12,marginBottom:14},highestText:{fontSize:28,fontWeight:"800",color:"#fff"},
  highestCard:{width:"100%",backgroundColor:"#171a43",borderRadius:22,padding:20,flexDirection:"row",alignItems:"center"},
  coin:{width:115,height:115,borderRadius:58,backgroundColor:"#4b3b42",alignItems:"center",justifyContent:"center",marginRight:20},
  coinText:{color:"#ffad3d",fontWeight:"800",fontSize:18,textAlign:"center"},highestCopy:{fontSize:18,color:"#fff",lineHeight:26},
  inviteMore:{backgroundColor:"#626681",alignSelf:"flex-start",paddingHorizontal:22,paddingVertical:12,borderRadius:24,marginTop:14},
  inviteMoreText:{color:"#fff",fontWeight:"700"},
  claimScroll:{padding:18,paddingBottom:35},claimPanel:{backgroundColor:"#15183d",borderRadius:24,padding:24},
  claimTitle:{fontSize:26,fontWeight:"800",color:"#fff",textAlign:"center"},claimAmount:{fontSize:70,fontWeight:"800",color:"#fff",textAlign:"center",marginVertical:18},
  usd:{fontSize:20,fontWeight:"500"},costCard:{backgroundColor:"#3b3d61",borderRadius:18,padding:18,marginTop:10,flexDirection:"row",alignItems:"center"},
  down:{width:52,height:52,borderRadius:26,backgroundColor:"#484b70",alignItems:"center",justifyContent:"center",marginRight:16},downText:{color:COLORS.orange,fontSize:23},
  costLabel:{fontSize:22,color:"#fff"},balanceAfter:{fontSize:14,color:"#b7bad0",marginTop:6},costValue:{fontSize:25,color:"#fff",fontWeight:"800",textAlign:"right"},balanceValue:{fontSize:14,color:"#b7bad0",fontWeight:"700",textAlign:"right",marginTop:5},
  warning:{fontSize:18,color:"#fff",lineHeight:28,marginTop:24},redeem:{flex:1,padding:18},redeemPanel:{backgroundColor:"#15183d",borderRadius:24,padding:24,flex:1},
  animationArea:{flex:1,alignItems:"center",justifyContent:"center",marginTop:20},person:{alignItems:"center",height:160,justifyContent:"center"},head:{width:42,height:42,borderRadius:21,backgroundColor:"#fff"},body:{width:22,height:90,borderRadius:11,backgroundColor:"#fff",marginTop:8},
  redeemStatus:{fontSize:25,color:"#fff",fontWeight:"800",textAlign:"center",marginTop:20},
  success:{flex:1,alignItems:"center",justifyContent:"center",padding:28},successCircle:{width:190,height:190,borderRadius:95,backgroundColor:COLORS.green,alignItems:"center",justifyContent:"center",marginBottom:30},successCheck:{fontSize:110,color:"#fff",fontWeight:"300"},successText:{fontSize:32,color:"#fff",fontWeight:"800",textAlign:"center"},successSub:{fontSize:17,color:COLORS.muted,textAlign:"center",marginTop:14,marginBottom:40}
});
