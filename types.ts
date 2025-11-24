
export interface Product {
  id: string;
  name: string;
  barcode?: string;
  category: string;
  price: number;
  costPrice?: number;
  quantity: number;
  minQuantity?: number;
  trackingMethod?: 'quantity' | 'value';
  pricePerCarton?: number;
  boxesPerCarton?: number;
  piecesPerBox?: number;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number; // price per unit at the time of sale
  costPrice?: number;
}

export interface Invoice {
  id:string;
  invoiceNumber: string;
  date: string;
  items: InvoiceItem[];
  totalAmount: number;
  totalProfit?: number;
  paidAmount: number;
  customerName: string;
  status: 'paid' | 'debt';
  receivedBy?: string;
}

export interface DebtLogEntry {
  id: string;
  timestamp: string;
  action: 'create' | 'pay' | 'delete' | 'edit_customer' | 'apply_payment' | 'edit_amount' | 'return';
  details: string;
  invoiceNumber?: string;
  customerName: string;
  amount?: number;
  receivedBy?: string; // Added receivedBy field
}

export interface ManualTransaction {
  id: string;
  date: string;
  type: 'deposit' | 'withdrawal';
  description: string;
  amount: number;
}

export interface SoundSettings {
  base64Audio: string | null;
  fileName: string | null;
  mimeType: string | null; // Added mimeType
  volume: number;
  isMuted: boolean;
}

export interface CartonsToOrderState {
  [productId: string]: number | '';
}

export interface AutoDownloadBackupConfig {
  isEnabled: boolean;
  encryptionPassword?: string; // Optional if no password is set
  lastDownloadTimestamp: string | null;
}

export interface SecurityConfig {
  passwordHash: string | null;
  securityQuestion: string | null;
  securityAnswerHash: string | null;
  inventoryPasswordHash: string | null;
  treasuryPasswordHash: string | null;
  dataManagementPasswordHash: string | null;
}

// Added CartItem interface definition
export type CartItem = { 
    id: string; // Unique ID for the cart entry
    productId: string; 
    name: string; 
    quantity: number; 
    price: number;
    costPrice?: number;
    stock: number;
    trackingMethod: 'quantity' | 'value';
    isCustom?: boolean;
};

export interface AppState {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
  invoices: Invoice[];
  setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
  debtLog: DebtLogEntry[];
  setDebtLog: React.Dispatch<React.SetStateAction<DebtLogEntry[]>>;
  manualTransactions: ManualTransaction[];
  setManualTransactions: React.Dispatch<React.SetStateAction<ManualTransaction[]>>;
  setToastMessage: (message: string) => void;
  addDebtLogEntry: (entry: Omit<DebtLogEntry, 'id' | 'timestamp'>) => void;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  soundSettings: SoundSettings;
  setSoundSettings: React.Dispatch<React.SetStateAction<SoundSettings>>;
  cartonsToOrder: CartonsToOrderState;
  setCartonsToOrder: React.Dispatch<React.SetStateAction<CartonsToOrderState>>;
  autoDownloadBackupConfig: AutoDownloadBackupConfig;
  setAutoDownloadBackupConfig: React.Dispatch<React.SetStateAction<AutoDownloadBackupConfig>>;
  securityConfig: SecurityConfig;
  setSecurityConfig: React.Dispatch<React.SetStateAction<SecurityConfig>>;
  isAuthenticated: boolean;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  setShowLoginModal: React.Dispatch<React.SetStateAction<boolean>>;
}