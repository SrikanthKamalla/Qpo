export default function mapService() {
  return {
    autoFare: 203,
    duration: "45 minutes",
    rideId: "xyz",
  };
}

function sendNotificationToDrivers(arr){
console.log("notification sent to these driver with ride details",arr);
return arr[2];
}


export {sendNotificationToDrivers};