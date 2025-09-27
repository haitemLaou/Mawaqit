import React from 'react'
import { useState , useEffect , useMemo } from 'react';
import Prayer from './Prayer';
/*  */
import { styled, alpha } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import axios from 'axios';
import "moment/locale/ar";
import "moment/locale/ar-dz";
import moment from 'moment-hijri';





const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.black, 0.05),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.black, 0.1),
  },
  marginLeft: 0,
  width: "100%",
  display: "flex",
  alignItems: "center",
  paddingRight: theme.spacing(1),
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  marginLeft: theme.spacing(1),
  flex: 1,
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    transition: theme.transitions.create("width"),
    width: "100%",
  },
}));
export default function MainContent() {
  const hijriMonths = [
    "محرم",
    "صفر",
    "ربيع الأول",
    "ربيع الآخر",
    "جمادى الأولى",
    "جمادى الآخرة",
    "رجب",
    "شعبان",
    "رمضان",
    "شوال",
    "ذو القعدة",
    "ذو الحجة"
  ];
  const [remainingTime,setRemainingTime]=useState(null);
  const [wakt,setWakt] = useState({});
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("Jijel");
  const [prayer, setPrayer] = useState({});
  const [time, setTime] = useState("");
  const [hijriDate, setHijriDate]=useState("");
  const [miladiDate, setMiladiDate]=useState("");
  const [timeLeft, setTimeLeft] = useState("");
  const handleToggle = () => {
    setOpen((prev) => !prev);
  };
  useEffect(() => {
    
    const interval = setInterval(() => {
      moment.locale("ar-dz");
      setMiladiDate(moment().format('LL'));
      /* setHijriDate(moment().format('iYYYY/iM/iD')); */
      const mounthHijri = hijriMonths[moment().format('iM')-1]
      setHijriDate(`${moment().format("iD")} ${mounthHijri} ${moment().format("iYYYY")}`);
      moment.locale("en");
      
      setTime(moment().format("HH:mm:ss"));
      
      
    }, 1000);
    return () => clearInterval(interval);
  },[]);
  const fetchTimes = (cityName) => {
    axios.get("https://api.aladhan.com/v1/timingsByCity", {
      params: {
        city: cityName,
        country: "Algeria",   
        method: 2
      }
    })
    .then(res => {
      console.log(res);
      setPrayer(res.data.data.timings);
    })
    .catch(err => {
      console.error(err);
    });
  };

useEffect(() => {
    fetchTimes(value);
  }, [value]);
function calculateTime(){
  moment.locale("ar-dz");
  const momentNow = moment();
  let nextPrayer = null;
  let keyPrayer = "";
  let nextPrayerTimeMoment= null;
  const Isha = prayer.Isha;
  const Maghrib = prayer.Maghrib;
  const Asr = prayer.Asr;
  const Dhuhr = prayer.Dhuhr;
  const Fajr = prayer.Fajr;
  const IshaMoment = moment(Isha , "HH:mm").set({
    year: momentNow.year(),
    month: momentNow.month(),
    date: momentNow.date()
  });
  const MaghribMoment = moment(Maghrib , "HH:mm").set({
    year: momentNow.year(),
    month: momentNow.month(),
    date: momentNow.date()
  });
  const AsrMoment = moment(Asr , "HH:mm").set({
    year: momentNow.year(),
    month: momentNow.month(),
    date: momentNow.date()
  });
  const DhuhrMoment = moment(Dhuhr , "HH:mm").set({
    year: momentNow.year(),
    month: momentNow.month(),
    date: momentNow.date()
  });
  const FajrMoment = moment(Fajr , "HH:mm").set({
    year: momentNow.year(),
    month: momentNow.month(),
    date: momentNow.date()
  });
  if(momentNow.isBefore(FajrMoment)){
    nextPrayer="الفجر";
    keyPrayer = "Fajr"; 
    nextPrayerTimeMoment = FajrMoment;
  }else if(momentNow.isBefore(DhuhrMoment) && momentNow.isAfter(FajrMoment)){
    keyPrayer = "Dhuhr";
    nextPrayer="الظهر";
    nextPrayerTimeMoment = DhuhrMoment;
  }else if(momentNow.isBefore(AsrMoment) && momentNow.isAfter(DhuhrMoment)){
    keyPrayer = "Asr";
    nextPrayer="العصر";
    nextPrayerTimeMoment = AsrMoment;
  }else if(momentNow.isBefore(MaghribMoment) && momentNow.isAfter(AsrMoment)){
    keyPrayer = "Maghrib"
    nextPrayer="المغرب";
    nextPrayerTimeMoment = MaghribMoment;
  }else if(momentNow.isBefore(IshaMoment) && momentNow.isAfter(MaghribMoment)){
    nextPrayer="العشاء";
    keyPrayer="Isha";
    nextPrayerTimeMoment = IshaMoment;
  }else{
    keyPrayer = "Fajr";
    nextPrayer="الفجر";
    nextPrayerTimeMoment = FajrMoment;

  }
  setWakt({nextPrayer,keyPrayer}); 
  let remainingTime = nextPrayerTimeMoment.diff(momentNow);
  if(remainingTime < 0){
    const midnightDiff = moment("23:59:59" , "hh:mm:ss").set({
    year: momentNow.year(),
    month: momentNow.month(),
    date: momentNow.date()
    }).diff(momentNow);
    const fajrToMidnightDiff = FajrMoment.diff(moment("00:00:00" , "hh:mm:ss"));
    const totalTime = Number(fajrToMidnightDiff) + Number(midnightDiff) ;
    console.log(`${moment.duration(midnightDiff).hours()} : ${moment.duration(midnightDiff).minutes()} : ${moment.duration(midnightDiff).seconds()}`)
    console.log(`${moment.duration(fajrToMidnightDiff).hours()} : ${moment.duration(fajrToMidnightDiff).minutes()} : ${moment.duration(fajrToMidnightDiff).seconds()}`)
    console.log(`${moment.duration(totalTime).hours()} : ${moment.duration(totalTime).minutes()} : ${moment.duration(totalTime).seconds()}`)
    remainingTime = totalTime;
    /* const midnightDiff = moment("23:59:59" , "hh:mm:ss").diff(momentNow); */
  }
  const durationRemainingTime = moment.duration(remainingTime);




  
  setRemainingTime(`${durationRemainingTime.hours()}:${durationRemainingTime.minutes()}:${durationRemainingTime.seconds()}`)
  
  }
useEffect(()=>{
  calculateTime();
},[time])
  
  return (
    
    <div className="container" style={{height:"95%" , width:"100%"}}>
        <header>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {open && (
                <Search>
                  <StyledInputBase
                    placeholder="ابحث هنا…"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    autoFocus
                  />
                </Search>
              )}

              <IconButton onClick={handleToggle}>
                <SearchIcon />
              </IconButton>
            </Box> 
            <div className="title">
                <p>{value}</p>
            </div>
            <NotificationsOutlinedIcon/>
        </header>
        <div className="middle" >
            <div className="Shuruq">
                <div>الشروق</div>
                <div className="Shuruqtime">{prayer.Sunrise}</div>
            </div>
            <div className="date">
                <div className="info" style={{direction:"rtl"}}>
                    <div className="clock">
                        {time}
                    </div>
                    <div className="dayh" >
                        {hijriDate}
                    </div>
                    <div className="daym">
                        {miladiDate}

                    </div>

                </div>
            
                <div className="remember">
                  <img src='.\cupola.png' alt=''/>
                  <h2>الوقت المتبقي لصلاة {wakt.nextPrayer} {remainingTime}</h2>
                  <img src='.\cupola.png' alt='' />  

                </div>
            </div>
            <div className="Yumuah">
                <div>الجمعة</div>
                <div className="Yumuahtime">13:00</div>
            </div>
            
        </div>

        <div style={{display:"flex" , justifyContent:"space-between" , alignItems:"center" , direction:"rtl"}}>
          <Prayer salah="الفجر" wait="20+" adan={prayer.Fajr} wakt={wakt.nextPrayer}/>
          <Prayer salah="الظهر" wait="13+" adan={prayer.Dhuhr} wakt={wakt.nextPrayer}/>
          <Prayer salah="العصر" wait="13+" adan={prayer.Asr} wakt={wakt.nextPrayer}/>
          <Prayer salah="المغرب" wait="3+" adan={prayer.Maghrib} wakt={wakt.nextPrayer}/>
          <Prayer salah="العشاء" wait="13+" adan={prayer.Isha} wakt={wakt.nextPrayer}/>
        </div>      
        
        {/* <div className="prayers" style={{direction:"rtl"}}>
            <div className="fajr" id="pray">
                <div className="salah">
                    <h1>الفجر</h1>
                </div>
                <div className="time">
                    <h1>{prayer.Fajr}</h1>  
                </div>
                <div className="wait">
                    <h1>20+</h1>
                </div>
            </div>
            <div className="duhr" id="pray">
                <div className="salah">
                    <h1>الظهر</h1>
                </div>
                <div className="time">
                    <h1>{prayer.Dhuhr}</h1>  
                </div>
                <div className="wait">
                    <h1>13+</h1>
                </div>

            </div>
            <div className="asr" id="pray">
                <div className="salah">
                    <h1>العصر</h1>
                </div>
                <div className="time">
                    <h1>{prayer.Asr}</h1>  
                </div>
                <div className="wait">
                    <h1>13+</h1>
                </div>

            </div>
            <div className="maghrib" id="pray">
                <div className="salah">
                    <h1>المغرب</h1>
                </div>
                <div className="time">
                    <h1>{prayer.Maghrib}</h1>  
                </div>
                <div className="wait">
                    <h1> <pre>3+ </pre></h1>
                </div>

            </div>
            <div className="isha" id="pray">
                <div className="salah">
                    <h1>العشاء</h1>
                </div>
                <div className="time">
                    <h1>{prayer.Isha}</h1>  
                </div>
                <div className="wait">
                    <h1>13+</h1>
                </div>

            </div>
        </div> */}


    </div>
    
    
  )
}
