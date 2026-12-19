export type View='Dashboard'|'Orders'|'Menu'|'Tables'|'Inventory'|'Staff'|'Reports'|'Settings'|'Customer Order View'|'Kitchen Display'|'Rooms'|'Reception Desk'|'Housekeeping'|'Maintenance'
export type TableStatus='Occupied'|'Available'|'Cleaning'
export type OrderStatus='New'|'Preparing'|'Ready'|'Served'|'Paid'|'Void'
export interface MenuItem {id:string;name:string;category:string;description:string;price:number;available:boolean;recipe:Record<string,number>;image:string;localFoods?:string[];sauces?:string[]}
export interface Ingredient {id:string;name:string;quantity:number;unit:string;cost:number;threshold:number;lastRestocked:string}
export interface OrderLine {itemId:string;name:string;price:number;qty:number;note:string;seatNo?:string;localFood?:string;sauce?:string}
export interface POSOrder {id:string;tableId?:number;seatNo?:string;type:'Dine-in'|'Takeaway'|'Delivery';lines:OrderLine[];status:OrderStatus;subtotal:number;serviceFee:number;total:number;createdAt:string;payment?:string;waiterName?:string}
export interface TableInfo {id:number;status:TableStatus;guests:number;orderId?:string;bill:number;elapsed:number}
export interface StaffMember {id:string;name:string;role:string;sector?:string;assignedTask?:string;status:'Active'|'Off duty'|'Inactive'|'Fired';orders:number;sales:number;shiftName?:string;shiftStart?:string;shiftEnd?:string;firedAt?:string}
export interface Settings {restaurant:string;serviceFee:number;vat:boolean;tableCount:number;refreshInterval:number;logoImage?:string;seatLabels?:string[]}
export interface ShiftRecord {id:string;employee:string;employeeRole:string;action:'Started'|'Left';timestamp:string;cash:number;accounts:number;openingFloat:number;closingCash:number;notes:string}
export type RoomStatus='Available'|'Occupied'|'Reserved'|'Dirty'|'Cleaning'|'Maintenance'|'Inactive'
export type PaymentMethod='Cash'|'MTN MoMo'|'Airtel Money'|'Card / Bank'
export interface HotelRoom {id:string;number:string;name:string;category:string;floor:string;rate:number;capacity:number;bed:string;amenities:string[];status:RoomStatus;note?:string;assignedAttendant?:string}
export interface FolioEntry {id:string;description:string;amount:number;createdAt:string;source:'Room'|'Restaurant'|'Payment';method?:PaymentMethod}
export interface GuestStay {id:string;guestName:string;phone:string;idType:string;idNumber:string;roomId:string;checkIn:string;checkOut:string;nights:number;rate:number;paid:number;paymentMethod:PaymentMethod;receptionist:string;status:'Reserved'|'Checked In'|'Checked Out';folio:FolioEntry[]}
export interface HotelActivity {id:string;staff:string;action:string;roomNumber:string;createdAt:string}
