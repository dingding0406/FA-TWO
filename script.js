function printSummary() {

let patientName = document.getElementById("patientName").value;
let IDNumber = document.getElementById("IDNumber").value;
let service = document.getElementById("service").value;
let sessions = document.getElementById("sessions").value;
let type = document.getElementById("type").value;
let subtotal = calculateSubtotal(service, sessions);
let discount = calculateDiscount(subtotal, type);
let total = subtotal - discount;
document.getElementById("summary").innerHTML =

"Patient Name: " + patientName + "<br>" +
"ID #: " + IDNumber + "<br>" +
"Service Selected: " + service + "<br>" +
"Sessions: " + sessions + "<br>" +
"Customer Type: " + type + "<br>" +
"Subtotal: PHP " + subtotal + "<br>" +
"Discount: PHP " + discount + "<br>" +
"Final Total: PHP " + total;
return false;

}



function calculateSubtotal(service, sessions) {
let price;
switch(service) {
case "Dental":
price = 850;
break;

case "Eye":
price = 900;
break;

case "Physical":
price = 800;
break;


default:

return "Service not found";

}


return price * sessions;

}



function calculateDiscount(total, custType) {
if(custType === "PWD/Senior") {
return total * 0.15;
}

else {

return 0;

}

}