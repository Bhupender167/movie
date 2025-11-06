const TimeFormat = (minute)=>{
    const hours = Math.floor(minute/60);
    const remaining = minute%60;
    return `${hours}h ${remaining}m`
}

export default TimeFormat