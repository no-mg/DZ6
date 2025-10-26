// задание 1

interface ApiResponse<T> {
    data: T;
    status: number;
    message?: string;
    error: string | null;
}

interface User {
  id: number;
  name: string;
  age?: number;
  tg: string | null;
}

const user: User = {
    id: 1,
    name: "Лёха",
    age: 24,
    tg: null
}

const response: ApiResponse<User> = {
    data: user,
    status: 100,
    error: "404"
} 

// задание 2

type Product = {
    id: number
    title: string
    price: number
}

type DiscountedProduct = Product & {
    discount: number
    expiration_date: string
}

const item: DiscountedProduct = {
    id: 2,
    title: "ice-cream",
    price: 100,
    discount: 10,
    expiration_date: "10.04.2004"
}

// задание 3

function wrap<T>(value: T) {
  return { value };
}