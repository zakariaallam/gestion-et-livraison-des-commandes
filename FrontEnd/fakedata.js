// Fake users
export const users = [
  { id: 1, name: "Ali", email: "ali@mail.com", role: "client" },
  { id: 2, name: "Sara", email: "sara@mail.com", role: "livreur" },
  { id: 3, name: "Admin", email: "admin@mail.com", role: "admin" },
];

// Fake orders
export const orders = [
  { id: 1, client: "Ali", status: "Créée", description: "Commande 1" },
  { id: 2, client: "Ali", status: "En attente d’offres", description: "Commande 2" },
  { id: 3, client: "Ali", status: "Expédiée", description: "Commande 3" },
];

// Fake offers
export const offers = [
  { id: 1, orderId: 2, livreur: "Sara", price: 50, duration: "2h" },
  { id: 2, orderId: 2, livreur: "John", price: 45, duration: "3h" },
];

// Fake notifications
export const notifications = [
  { id: 1, user: "Ali", text: "Sara a envoyé une offre pour votre commande 2" },
  { id: 2, user: "Sara", text: "Votre offre a été acceptée" },
];
