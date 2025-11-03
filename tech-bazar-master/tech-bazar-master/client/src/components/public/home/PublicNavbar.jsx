import { Fragment, useState } from "react";
import logo from "./../../../assets/logo.svg";
import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    Popover,
    PopoverButton,
    PopoverGroup,
    PopoverPanel,
    Tab,
    TabGroup,
    TabList,
    TabPanel,
    TabPanels,
} from "@headlessui/react";
import {
    Bars3Icon,
    MagnifyingGlassIcon,
    ShoppingCartIcon,
    UserIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import Command from "../../share/Command";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";   // 🟢 Redux import

const navigation = {
    categories: [
        {
            name: "Mobile",
            featured: [
                { name: "Gaming", href: "#" },
                { name: "Daily Use", href: "#" },
                { name: "Pro", href: "#" },
            ],
            collection: [
                { name: "Everything", href: "#" },
                { name: "Core", href: "#" },
                { name: "New Arrivals", href: "#" },
                { name: "Sale", href: "#" },
            ],
            categories: [
                { name: "Basic", href: "#" },
                { name: "Artwork", href: "#" },
                { name: "Bottoms", href: "#" },
                { name: "Accessories", href: "#" },
            ],
            brands: [
                { name: "Apple", href: "#" },
                { name: "Samsung", href: "#" },
                { name: "Realme", href: "#" },
                { name: "Vivo", href: "#" },
                { name: "Oppo", href: "#" },
            ],
        },
        {
            name: "Laptops",
            featured: [
                { name: "Everyday", href: "#" },
                { name: "Gaming", href: "#" },
                { name: "AI Powered", href: "#" },
            ],
            collection: [
                { name: "Everything", href: "#" },
                { name: "Core", href: "#" },
                { name: "New Arrivals", href: "#" },
                { name: "Sale", href: "#" },
            ],
            categories: [
                { name: "i9 / i7", href: "#" },
                { name: "Ryzen", href: "#" },
            ],
            brands: [
                { name: "Apple", href: "#" },
                { name: "Dell", href: "#" },
                { name: "HP", href: "#" },
                { name: "Asus", href: "#" },
                { name: "Lenovo", href: "#" },
            ],
        },
    ],
    pages: [
        { name: "Company", href: "#" },
        { name: "Stores", href: "#" },
        { name: "Sale", href: "#" },
    ],
};

const PublicNavbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [show, setShow] = useState(false);


    const { cart } = useSelector((state) => state.auth);

    return (
        <>


            {/* Mobile Menu */}
            <Dialog
                open={mobileMenuOpen}
                onClose={setMobileMenuOpen}
                className="relative z-40 lg:hidden"
            >
                <DialogBackdrop className="fixed inset-0 bg-black/25 transition-opacity duration-300 ease-linear data-closed:opacity-0" />
                <div className="fixed inset-0 z-40 flex">
                    <DialogPanel className="relative flex w-full max-w-xs transform flex-col overflow-y-auto bg-white pb-12 shadow-xl transition duration-300 ease-in-out data-closed:-translate-x-full">
                        <div className="flex px-4 pt-5 pb-2">
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(false)}
                                className="relative -m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
                            >
                                <XMarkIcon aria-hidden="true" className="size-6" />
                            </button>
                        </div>

                        {/* Links */}
                        <TabGroup className="mt-2">
                            <div className="border-b border-gray-200">
                                <TabList className="-mb-px flex space-x-8 px-4">
                                    {navigation.categories.map((category) => (
                                        <Tab
                                            key={category.name}
                                            className="flex-1 border-b-2 border-transparent px-1 py-4 text-base font-medium whitespace-nowrap text-gray-900 data-selected:border-indigo-600 data-selected:text-indigo-600 focus:outline-none"
                                        >
                                            {category.name}
                                        </Tab>
                                    ))}
                                </TabList>
                            </div>
                            <TabPanels as={Fragment}>
                                {navigation.categories.map((category) => (
                                    <TabPanel
                                        key={category.name}
                                        className="space-y-12 px-4 pt-10 pb-6"
                                    >
                                        <div className="grid grid-cols-1 gap-6">
                                            {/* Featured */}
                                            <div>
                                                <p className="font-medium text-gray-900">Featured</p>
                                                <ul className="mt-4 space-y-3">
                                                    {category.featured.map((item) => (
                                                        <li key={item.name}>
                                                            <a
                                                                href={item.href}
                                                                className="text-gray-500 hover:text-indigo-600"
                                                            >
                                                                {item.name}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            {/* Categories */}
                                            <div>
                                                <p className="font-medium text-gray-900">Categories</p>
                                                <ul className="mt-4 space-y-3">
                                                    {category.categories.map((item) => (
                                                        <li key={item.name}>
                                                            <a
                                                                href={item.href}
                                                                className="text-gray-500 hover:text-indigo-600"
                                                            >
                                                                {item.name}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </TabPanel>
                                ))}
                            </TabPanels>
                        </TabGroup>
                    </DialogPanel>
                </div>
            </Dialog>

            {/* Desktop Navbar */}
            <header className="relative z-10 shadow">
                <nav aria-label="Top">
                    {/* Top Bar */}
                    <div className="bg-gray-900">
                        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                            <p className="flex-1 text-center text-sm font-medium text-white lg:flex-none">
                                🚚 Free delivery on orders over ₹500
                            </p>
                            <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:space-x-6">
                                <a
                                    href="#"
                                    className="text-sm font-medium text-white hover:text-indigo-400"
                                >
                                    Create an account
                                </a>
                                <span className="h-6 w-px bg-gray-600" />
                                <Link
                                    to="/login"
                                    className="text-sm font-medium text-white hover:text-indigo-400"
                                >
                                    Sign in
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Main Nav */}
                    <div className="bg-white">
                        <div className="border-b border-gray-200">
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                <div className="flex h-16 items-center justify-between">
                                    {/* Logo */}
                                    <div className="flex items-center">
                                        <Link to="/">
                                            <img alt="Logo" src={logo} className="h-10 w-auto" />
                                        </Link>
                                    </div>

                                    {/* Desktop Menu */}
                                    <PopoverGroup className="hidden lg:ml-8 lg:flex lg:space-x-8">
                                        {navigation.categories.map((category) => (
                                            <Popover key={category.name} className="relative">
                                                {({ open }) => (
                                                    <>
                                                        <PopoverButton
                                                            className={`relative text-sm font-medium transition-colors duration-300 ${open
                                                                ? "text-indigo-600"
                                                                : "text-gray-700 hover:text-gray-900"
                                                                }`}
                                                        >
                                                            {category.name}
                                                            <motion.span
                                                                layoutId="underline"
                                                                className={`absolute left-0 -bottom-1 h-0.5 w-full bg-indigo-600 ${open ? "opacity-100" : "opacity-0"
                                                                    }`}
                                                            />
                                                        </PopoverButton>

                                                        <AnimatePresence>
                                                            {open && (
                                                                <PopoverPanel
                                                                    as={motion.div}
                                                                    initial={{ opacity: 0, y: 10 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    exit={{ opacity: 0, y: 10 }}
                                                                    transition={{ duration: 0.2 }}
                                                                    className="absolute left-0 top-full z-20 mt-2 w-72 rounded-lg bg-white p-6 shadow-lg ring-1 ring-black/5"
                                                                >
                                                                    <p className="font-medium text-gray-900 mb-3">
                                                                        Featured
                                                                    </p>
                                                                    <ul className="space-y-2">
                                                                        {category.featured.map((item) => (
                                                                            <li key={item.name}>
                                                                                <a
                                                                                    href={item.href}
                                                                                    className="text-gray-600 hover:text-indigo-600"
                                                                                >
                                                                                    {item.name}
                                                                                </a>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </PopoverPanel>
                                                            )}
                                                        </AnimatePresence>
                                                    </>
                                                )}
                                            </Popover>
                                        ))}
                                    </PopoverGroup>

                                    {/* Right Icons */}
                                    <div className="flex items-center space-x-4">
                                        <button
                                            onClick={() => setShow(!show)}
                                            className="p-2 text-gray-400 hover:text-indigo-600"
                                        >
                                            <MagnifyingGlassIcon className="h-6 w-6" />
                                        </button>
                                        {show && <Command show={show} />}
                                        <Link
                                            to="/login"
                                            className="p-2 text-gray-400 hover:text-indigo-600"
                                        >
                                            <UserIcon className="h-6 w-6" />
                                        </Link>
                                        <Link
                                            to="/cart"
                                            className="relative p-2 text-gray-400 hover:text-indigo-600"
                                        >
                                            <ShoppingCartIcon className="h-6 w-6" />
                                            {cart && (
                                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                                                    {cart.length}
                                                </span>
                                            )}
                                        </Link>
                                        {/* Mobile Menu Btn */}
                                        <button
                                            type="button"
                                            onClick={() => setMobileMenuOpen(true)}
                                            className="lg:hidden p-2 text-gray-400 hover:text-indigo-600"
                                        >
                                            <Bars3Icon className="h-6 w-6" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
};

export default PublicNavbar;