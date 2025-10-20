import { ClientLayout } from "../layouts";
import { 
    SelectTable, Categories, Products, 
    Cart, OrdersHistory 
} from "../pages/Client";

const routesClient = [
    {
        path: "/",
        layout: ClientLayout,
        component: SelectTable,
        exact: true,
    },
    {
        path: "/client/:tableNum",
        layout: ClientLayout,
        component: Categories,
        exact: true,
        
    },
    {
        path: "/client/:tableNum/cart",
        layout: ClientLayout,
        component: Cart,
        exact: true,
    },
    {
        path: "/client/:tableNum/orders",
        layout: ClientLayout,
        component: OrdersHistory,
        exact: true,
    },
    {
        path: "/client/:tableNum/:idCategory",
        layout: ClientLayout,
        component: Products,
        exact: true,
    },
];

export default routesClient;