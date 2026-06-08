import { Customer } from "./index";

interface SpecialCustomer extends Customer {
    couponQuantity: number;
}

const specialCustomer: SpecialCustomer = {
    couponQuantity: 10,
    name: "Rony",
    age: 30
}