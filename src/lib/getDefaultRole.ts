import { redirect } from "react-router";

export default function getDefaultRole() {
    const localStorageEntry = localStorage.getItem("mock-app");
    if (!localStorageEntry) throw redirect;
}