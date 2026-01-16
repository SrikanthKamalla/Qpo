import { Router } from "express";
import mapService, { sendNotificationToDrivers } from "../dummyData/dummy.js";

const router = Router();

router.post("/bookRide", (req, res) => {
  const { userId, pickup, destination } = req.body;
  //here we need map service to get the fare and ride related details that need to show in user UI
  const rideDetails = mapService(pickup, destination);
  rideDetails.rideId = "ride_123";
  //and also we save all the ride details in DB including otp in Ride collection/table
  // rideId get form the DB after storing
  //need to use try catch block for db call to catch the errors by the DB

  res.status(200).send({
    success: true,
    ...rideDetails, // rideId from rideDetails is send while selecting the vehicle which received in "selectAuto"
  });
});

router.post("/selectAuto", async (req, res) => {
  const { rideDetails } = req.body;

  // here we need to send the notification to all drivers who are in the active
  // wee need to wait for the driver response from the requested drivers accept or reject

  const activeDriver = [
    { driverId: "101", maxDistance: 5 },
    { driverId: "102", maxDistance: 15 },
    { driverId: "103", maxDistance: 3 },
  ];

  const acceptedDriver = sendNotificationToDrivers(activeDriver, rideDetails); // rideDetails contains rideID using it driver will connect to web socket
  console.log(acceptedDriver);
  res.status(200).send({
    success: true,
    rideDetails, 
    acceptedDriver,// rideDetails contains rideID using it user will connect to web socket
    otp: 1234, // we also send otp
  });
});

// Driver starts trip (API call) (1)

router.get("startRide", async (req, res) => {
  //from the driver side
  const { rideId, driverOtp } = req.params;
  const rideDetails = {
    // await Ride.findById({rideId}); this the DB call to get the userDetails
    autoFare: 203,
    duration: "45 minutes",
    rideId: "xyz",
    otp: 1234, //dummy opt
    //including user, driver, ride(otp also) details
  };

  if (driverOtp != rideDetails.otp) {
    return res.status(401).send({
      success: false,
      message: "Otp not match",
    });
  }

  // update the status from "Rider Assigned to Ride Started" in DB

  res.status(200).send({
    success: true,
    message: "start the ride",
  });
});

// Driver ends trip (API call) (1)

router.post("endRide", (req, res) => {
  // iam assuming paymentMethod are only cash and upi
  const { rideId, paymentMethod } = req.body;
  if (paymentMethod == "cash") {
    // update the DB paymentMethod to cash
    return res.status(200).send({
      success: true,
      message: "collect the cash",
    });
  }

  res.status(200).send({
    success: true,
    message: "navigate to the page showing QR",
  });
});
export default router;
