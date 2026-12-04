import AddPillModal from "../components/AddPillModal/AddPillModal";
import MedicineCard from "../components/MedicineCard/MedicineCard";
import { usePillboxStore } from "../store/usePillboxStore";

const Pillbox = () => {

    // const pillbox = usePillboxStore((state) => state.pillbox);
    const pillbox = [
        {
            id: 1,
            name: "Парацетамол",
            category: "Обезболивающее",
            form: "Таблетки",
            quantity: 100,
            remainingQuantity: 75,
            unit: "мг",
            expirationDate: "2026-05-15",
            dosage: 500
        },
        {
            id: 2,
            name: "Амоксициллин",
            category: "Антибиотик",
            form: "Капсулы",
            quantity: 50,
            remainingQuantity: 32,
            unit: "мг",
            expirationDate: "2025-11-30",
            dosage: 250
        },
        {
            id: 3,
            name: "Ибупрофен",
            category: "Противовоспалительное",
            form: "Таблетки",
            quantity: 80,
            remainingQuantity: 80,
            unit: "мг",
            expirationDate: "2027-02-20",
            dosage: 400
        },
        {
            id: 4,
            name: "Смекта",
            category: "Сорбент",
            form: "Порошок",
            quantity: 30,
            remainingQuantity: 12,
            unit: "г",
            expirationDate: "2025-08-10"
        },
        {
            id: 5,
            name: "Витамин C",
            category: "Витамины",
            form: "Драже",
            quantity: 200,
            remainingQuantity: 150,
            unit: "мг",
            expirationDate: "2026-12-01",
            dosage: 100
        },
        {
            id: 6,
            name: "Лоратадин",
            category: "Антигистаминное",
            form: "Таблетки",
            quantity: 60,
            remainingQuantity: 45,
            unit: "мг",
            expirationDate: "2026-03-18",
            dosage: 10
        },
        {
            id: 7,
            name: "Називин",
            category: "Сосудосуживающее",
            form: "Спрей",
            quantity: 20,
            remainingQuantity: 8,
            unit: "мл",
            expirationDate: "2025-09-25"
        },
        {
            id: 8,
            name: "Омепразол",
            category: "Ингибитор протонной помпы",
            form: "Капсулы",
            quantity: 40,
            remainingQuantity: 40,
            unit: "мг",
            expirationDate: "2027-06-14",
            dosage: 20
        },
        {
            id: 9,
            name: "Аспирин",
            category: "Антиагрегант",
            form: "Таблетки",
            quantity: 90,
            remainingQuantity: 60,
            unit: "мг",
            expirationDate: "2025-12-31",
            dosage: 75
        },
        {
            id: 10,
            name: "Мукалтин",
            category: "Отхаркивающее",
            form: "Таблетки",
            quantity: 50,
            remainingQuantity: 0,
            unit: "мг",
            expirationDate: "2025-04-22",
            dosage: 50
        }
    ];

    return (
        <>
            <h1 style={{marginBottom: "1rem", marginTop: "1rem"}}>Моя аптечка</h1>
            <AddPillModal />
            {pillbox.map((medicine) => (
                <MedicineCard key={medicine.id} medicine={medicine} />
            ))}
        </>

    );
}

export default Pillbox;