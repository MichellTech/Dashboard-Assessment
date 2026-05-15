export type FabType = "Standard" | "Premium" | "Express";

export interface DraftingNote {
    id: number;
    author: string;
    avatar: string;
    text: string;
    timeAgo: string;
}

export interface UploadedFile {
    id: number;
    name: string;
    size: string;
    type: "dwg" | "jpg" | "pdf" | "png";
}

export interface ShopItem {
    id: number;
    fabRef: string;
    description: string;
    fabType: FabType;
    isNew?: boolean;
    fabId: number;
    jobNo: number;
    pieces: number;
    totalSqFt: number;
    wjTimeMinutes: number | null;
    confirmed: string | null;
    revenue: number | null;
    gp: number | null;
    fpComplete: string | null;
    date: string;
    salesPerson: string;
    // Detail fields
    account: string;
    area: string;
    stoneColor: string;
    stoneType: string;
    stoneThickness: string;
    edge: string;
    wjLinFt: number;
    edgeLF: number;
    cncLinFt: number;
    miterLinFt: number;
    slabSmithUsed: boolean;
    draftingNotes: DraftingNote[];
    uploadedFiles: UploadedFile[];
}

const NOTE_A: DraftingNote[] = [
    { id: 1, author: "Ngozi Obi", avatar: "", text: "Lorem ipsum dolor sit amet magna aliqua. veniam, quis nostrud exercitation", timeAgo: "2 hours ago" },
    { id: 2, author: "Chidi Eze", avatar: "", text: "Lorem ipsum dolor sit amegn qua. veniam, quis nostrud \\exercitation ul", timeAgo: "1 hour ago" },
    { id: 3, author: "Chidi Eze", avatar: "", text: "Lorem ipsum dolor sit amegn qua. veniam, quis nostrud \\exercitation ul", timeAgo: "1 hour ago" },
];
const NOTE_B: DraftingNote[] = [
    { id: 1, author: "Amaka Okonkwo", avatar: "", text: "Stone thickness confirmed with client. Proceeding with CS edge profile.", timeAgo: "3 hours ago" },
    { id: 2, author: "Tunde Adeyemi", avatar: "", text: "Slab selected and approved. Ready for cutting schedule.", timeAgo: "30 mins ago" },
];
const FILES_A: UploadedFile[] = [
    { id: 1, name: "Kitchen_Island.dwg", size: "2.4 MB", type: "dwg" },
    { id: 2, name: "Reference.jpg", size: "2.4 MB", type: "jpg" },
    { id: 3, name: "Kitchen_layout.pdf", size: "2.4 MB", type: "pdf" },
    { id: 4, name: "Kitchen_Island.dwg", size: "2.4 MB", type: "dwg" },
    { id: 5, name: "Reference.jpg", size: "1.8 MB", type: "jpg" },
];
const FILES_B: UploadedFile[] = [
    { id: 1, name: "Bathroom_Vanity.dwg", size: "1.9 MB", type: "dwg" },
    { id: 2, name: "Stone_sample.jpg", size: "3.1 MB", type: "jpg" },
    { id: 3, name: "Layout_plan.pdf", size: "1.2 MB", type: "pdf" },
];

export const shopData: ShopItem[] = [
    {
        id: 1, fabRef: "FAB-2024-0845", description: "Conference Table · Quartz",
        fabType: "Standard", isNew: true, fabId: 14425, jobNo: 9999, pieces: 14, totalSqFt: 17.1,
        wjTimeMinutes: null, confirmed: "2025-09-10", revenue: 5005.0, gp: null, fpComplete: "2025-09-10",
        date: "2025-10-08", salesPerson: "Amaka Okonkwo",
        account: "Test Martin", area: "Double vanity", stoneColor: "Test Martin", stoneType: "CS",
        stoneThickness: "Fresh concrete 3cm", edge: "CS", wjLinFt: 12.5, edgeLF: 12.4, cncLinFt: 40, miterLinFt: 12.5,
        slabSmithUsed: false, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 2, fabRef: "FAB-2024-0846", description: "Kitchen Island · Granite",
        fabType: "Standard", fabId: 33034, jobNo: 9999, pieces: 16, totalSqFt: 28.5,
        wjTimeMinutes: null, confirmed: null, revenue: null, gp: null, fpComplete: null,
        date: "2025-10-08", salesPerson: "Emeka Nwosu",
        account: "Bello Interiors", area: "Kitchen", stoneColor: "Nero Assoluto", stoneType: "GT",
        stoneThickness: "2cm polished", edge: "Eased", wjLinFt: 10.0, edgeLF: 14.2, cncLinFt: 32, miterLinFt: 8.0,
        slabSmithUsed: false, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 3, fabRef: "FAB-2024-0847", description: "Bathroom Vanity · Marble",
        fabType: "Standard", fabId: 33035, jobNo: 9999, pieces: 5, totalSqFt: 28.5,
        wjTimeMinutes: null, confirmed: null, revenue: null, gp: null, fpComplete: null,
        date: "2025-10-08", salesPerson: "Amaka Okonkwo",
        account: "Dike Residences", area: "Master Bath", stoneColor: "Calacatta Gold", stoneType: "MR",
        stoneThickness: "3cm honed", edge: "Beveled", wjLinFt: 8.0, edgeLF: 9.6, cncLinFt: 20, miterLinFt: 6.5,
        slabSmithUsed: true, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 4, fabRef: "FAB-2024-0848", description: "Reception Desk · Quartz",
        fabType: "Premium", isNew: true, fabId: 22101, jobNo: 8821, pieces: 20, totalSqFt: 42.0,
        wjTimeMinutes: 45, confirmed: "2025-10-01", revenue: 8200.0, gp: 3100.0, fpComplete: "2025-10-02",
        date: "2025-10-09", salesPerson: "Chidinma Eze",
        account: "Okafor Estates", area: "Lobby", stoneColor: "Arctic White", stoneType: "QZ",
        stoneThickness: "3cm polished", edge: "CS", wjLinFt: 18.0, edgeLF: 20.5, cncLinFt: 55, miterLinFt: 14.0,
        slabSmithUsed: false, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 5, fabRef: "FAB-2024-0849", description: "Outdoor Kitchen · Granite",
        fabType: "Express", fabId: 55678, jobNo: 7741, pieces: 8, totalSqFt: 12.3,
        wjTimeMinutes: 20, confirmed: "2025-10-03", revenue: 3200.0, gp: 980.0, fpComplete: null,
        date: "2025-10-09", salesPerson: "Tunde Adeyemi",
        account: "Nwosu Villa", area: "Outdoor", stoneColor: "Black Pearl", stoneType: "GT",
        stoneThickness: "3cm flamed", edge: "Bullnose", wjLinFt: 6.5, edgeLF: 8.0, cncLinFt: 18, miterLinFt: 5.0,
        slabSmithUsed: false, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 6, fabRef: "FAB-2024-0850", description: "Fireplace Surround · Marble",
        fabType: "Standard", fabId: 11293, jobNo: 6632, pieces: 11, totalSqFt: 19.7,
        wjTimeMinutes: null, confirmed: null, revenue: null, gp: null, fpComplete: null,
        date: "2025-10-09", salesPerson: "Emeka Nwosu",
        account: "Adeleke Homes", area: "Living Room", stoneColor: "Statuario", stoneType: "MR",
        stoneThickness: "2cm polished", edge: "Ogee", wjLinFt: 9.0, edgeLF: 11.0, cncLinFt: 28, miterLinFt: 7.5,
        slabSmithUsed: true, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 7, fabRef: "FAB-2024-0851", description: "Bar Top · Quartzite",
        fabType: "Premium", fabId: 44892, jobNo: 5510, pieces: 30, totalSqFt: 60.0,
        wjTimeMinutes: 90, confirmed: "2025-10-05", revenue: 14500.0, gp: 5600.0, fpComplete: "2025-10-06",
        date: "2025-10-10", salesPerson: "Chidinma Eze",
        account: "Obi Hotel Group", area: "Bar", stoneColor: "Sea Pearl", stoneType: "QT",
        stoneThickness: "3cm polished", edge: "Waterfall", wjLinFt: 24.0, edgeLF: 28.0, cncLinFt: 72, miterLinFt: 20.0,
        slabSmithUsed: false, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 8, fabRef: "FAB-2024-0852", description: "Powder Room · Onyx",
        fabType: "Express", isNew: true, fabId: 67321, jobNo: 4401, pieces: 6, totalSqFt: 9.8,
        wjTimeMinutes: 15, confirmed: "2025-10-07", revenue: 2100.0, gp: 700.0, fpComplete: null,
        date: "2025-10-10", salesPerson: "Amaka Okonkwo",
        account: "Ibrahim Designs", area: "Powder Room", stoneColor: "Green Onyx", stoneType: "ON",
        stoneThickness: "2cm backlit", edge: "Polished", wjLinFt: 5.0, edgeLF: 6.2, cncLinFt: 14, miterLinFt: 4.0,
        slabSmithUsed: false, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 9, fabRef: "FAB-2024-0853", description: "Master Bath · Calacatta",
        fabType: "Standard", fabId: 29834, jobNo: 3320, pieces: 18, totalSqFt: 33.4,
        wjTimeMinutes: 55, confirmed: "2025-10-08", revenue: 6750.0, gp: 2200.0, fpComplete: "2025-10-09",
        date: "2025-10-10", salesPerson: "Tunde Adeyemi",
        account: "Fashola Residences", area: "Master Bath", stoneColor: "Calacatta Oro", stoneType: "MR",
        stoneThickness: "3cm polished", edge: "CS", wjLinFt: 14.0, edgeLF: 16.8, cncLinFt: 42, miterLinFt: 11.0,
        slabSmithUsed: true, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 10, fabRef: "FAB-2024-0854", description: "Office Lobby · Travertine",
        fabType: "Premium", fabId: 38821, jobNo: 2211, pieces: 25, totalSqFt: 50.2,
        wjTimeMinutes: 70, confirmed: null, revenue: null, gp: null, fpComplete: null,
        date: "2025-10-11", salesPerson: "Emeka Nwosu",
        account: "Dangote Holdings", area: "Lobby", stoneColor: "Classic Ivory", stoneType: "TV",
        stoneThickness: "3cm filled", edge: "Chiseled", wjLinFt: 20.0, edgeLF: 23.5, cncLinFt: 60, miterLinFt: 17.0,
        slabSmithUsed: false, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 11, fabRef: "FAB-2024-0855", description: "Laundry Room · Porcelain",
        fabType: "Standard", fabId: 71230, jobNo: 1100, pieces: 9, totalSqFt: 14.6,
        wjTimeMinutes: null, confirmed: null, revenue: null, gp: null, fpComplete: null,
        date: "2025-10-11", salesPerson: "Amaka Okonkwo",
        account: "Eze Family Home", area: "Laundry", stoneColor: "Concrete Grey", stoneType: "PC",
        stoneThickness: "2cm matte", edge: "Eased", wjLinFt: 7.0, edgeLF: 8.4, cncLinFt: 22, miterLinFt: 6.0,
        slabSmithUsed: false, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 12, fabRef: "FAB-2024-0856", description: "Restaurant Bar · Soapstone",
        fabType: "Express", fabId: 83920, jobNo: 9988, pieces: 12, totalSqFt: 22.1,
        wjTimeMinutes: 30, confirmed: "2025-10-10", revenue: 4400.0, gp: 1500.0, fpComplete: "2025-10-11",
        date: "2025-10-11", salesPerson: "Chidinma Eze",
        account: "Ndidi Restaurant", area: "Bar Top", stoneColor: "Natural Soapstone", stoneType: "SS",
        stoneThickness: "3cm oiled", edge: "Bullnose", wjLinFt: 11.0, edgeLF: 13.2, cncLinFt: 33, miterLinFt: 9.0,
        slabSmithUsed: true, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 13, fabRef: "FAB-2024-0857", description: "Butler Pantry · Quartzite",
        fabType: "Standard", isNew: true, fabId: 90021, jobNo: 8877, pieces: 22, totalSqFt: 38.9,
        wjTimeMinutes: 60, confirmed: "2025-10-11", revenue: 7800.0, gp: 2900.0, fpComplete: null,
        date: "2025-10-12", salesPerson: "Tunde Adeyemi",
        account: "Uche Interiors", area: "Pantry", stoneColor: "Taj Mahal", stoneType: "QT",
        stoneThickness: "3cm polished", edge: "Mitered", wjLinFt: 16.0, edgeLF: 19.0, cncLinFt: 50, miterLinFt: 13.5,
        slabSmithUsed: false, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 14, fabRef: "FAB-2024-0858", description: "Island & Perimeter · Dolomite",
        fabType: "Premium", fabId: 10234, jobNo: 7766, pieces: 35, totalSqFt: 70.5,
        wjTimeMinutes: 100, confirmed: "2025-10-12", revenue: 18000.0, gp: 7200.0, fpComplete: "2025-10-13",
        date: "2025-10-12", salesPerson: "Emeka Nwosu",
        account: "Okonkwo Estate", area: "Kitchen", stoneColor: "Super White", stoneType: "DL",
        stoneThickness: "3cm polished", edge: "CS", wjLinFt: 28.0, edgeLF: 33.0, cncLinFt: 85, miterLinFt: 24.0,
        slabSmithUsed: true, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 15, fabRef: "FAB-2024-0859", description: "Mudroom Bench · Slate",
        fabType: "Express", fabId: 20345, jobNo: 6655, pieces: 4, totalSqFt: 7.2,
        wjTimeMinutes: 10, confirmed: null, revenue: null, gp: null, fpComplete: null,
        date: "2025-10-12", salesPerson: "Amaka Okonkwo",
        account: "Balogun Family", area: "Mudroom", stoneColor: "Autumn Slate", stoneType: "SL",
        stoneThickness: "2cm cleft", edge: "Natural", wjLinFt: 4.0, edgeLF: 5.0, cncLinFt: 12, miterLinFt: 3.5,
        slabSmithUsed: false, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 16, fabRef: "FAB-2024-0860", description: "Spa Wet Room · Limestone",
        fabType: "Standard", fabId: 30456, jobNo: 5544, pieces: 15, totalSqFt: 26.8,
        wjTimeMinutes: 40, confirmed: "2025-10-13", revenue: 5500.0, gp: 1800.0, fpComplete: "2025-10-14",
        date: "2025-10-13", salesPerson: "Chidinma Eze",
        account: "Chukwu Spa", area: "Wet Room", stoneColor: "Jerusalem Gold", stoneType: "LS",
        stoneThickness: "2cm honed", edge: "Pencil", wjLinFt: 12.0, edgeLF: 14.5, cncLinFt: 38, miterLinFt: 10.0,
        slabSmithUsed: false, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 17, fabRef: "FAB-2024-0861", description: "Wine Cellar · Black Granite",
        fabType: "Premium", isNew: true, fabId: 40567, jobNo: 4433, pieces: 28, totalSqFt: 55.0,
        wjTimeMinutes: 80, confirmed: "2025-10-14", revenue: 12000.0, gp: 4800.0, fpComplete: null,
        date: "2025-10-13", salesPerson: "Tunde Adeyemi",
        account: "Abiodun Cellars", area: "Wine Cellar", stoneColor: "Absolute Black", stoneType: "GT",
        stoneThickness: "3cm leathered", edge: "Eased", wjLinFt: 22.0, edgeLF: 26.0, cncLinFt: 66, miterLinFt: 18.0,
        slabSmithUsed: true, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 18, fabRef: "FAB-2024-0862", description: "Guest Bath · Carrara",
        fabType: "Express", fabId: 50678, jobNo: 3322, pieces: 7, totalSqFt: 11.4,
        wjTimeMinutes: 18, confirmed: "2025-10-15", revenue: 2800.0, gp: 900.0, fpComplete: "2025-10-15",
        date: "2025-10-14", salesPerson: "Emeka Nwosu",
        account: "Olawale Suites", area: "Guest Bath", stoneColor: "Carrara White", stoneType: "MR",
        stoneThickness: "2cm polished", edge: "Beveled", wjLinFt: 5.5, edgeLF: 6.8, cncLinFt: 16, miterLinFt: 4.5,
        slabSmithUsed: false, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
    {
        id: 19, fabRef: "FAB-2024-0863", description: "Utility Counter · Porcelain",
        fabType: "Standard", fabId: 60789, jobNo: 2211, pieces: 13, totalSqFt: 23.6,
        wjTimeMinutes: null, confirmed: null, revenue: null, gp: null, fpComplete: null,
        date: "2025-10-14", salesPerson: "Amaka Okonkwo",
        account: "Musa Contractors", area: "Utility", stoneColor: "Linen White", stoneType: "PC",
        stoneThickness: "2cm matt", edge: "Eased", wjLinFt: 10.5, edgeLF: 12.0, cncLinFt: 30, miterLinFt: 8.5,
        slabSmithUsed: false, draftingNotes: NOTE_A, uploadedFiles: FILES_A,
    },
    {
        id: 20, fabRef: "FAB-2024-0864", description: "Grand Island · Exotic Granite",
        fabType: "Premium", fabId: 70890, jobNo: 1100, pieces: 40, totalSqFt: 80.0,
        wjTimeMinutes: 120, confirmed: "2025-10-15", revenue: 22000.0, gp: 9000.0, fpComplete: "2025-10-16",
        date: "2025-10-15", salesPerson: "Chidinma Eze",
        account: "Adeyemi Mansion", area: "Grand Kitchen", stoneColor: "Blue Bahia", stoneType: "GT",
        stoneThickness: "3cm polished", edge: "Waterfall", wjLinFt: 32.0, edgeLF: 38.0, cncLinFt: 96, miterLinFt: 28.0,
        slabSmithUsed: true, draftingNotes: NOTE_B, uploadedFiles: FILES_B,
    },
];

export const salesPersons = [...new Set(shopData.map((d) => d.salesPerson))];
export const fabTypes = [...new Set(shopData.map((d) => d.fabType))];

export interface DateRange {
    label: string;
    start: string; // ISO
    end: string;   // ISO
}

export const dateRanges: DateRange[] = [
    { label: "8 Oct – 10 Oct",  start: "2025-10-08", end: "2025-10-10" },
    { label: "11 Oct – 12 Oct", start: "2025-10-11", end: "2025-10-12" },
    { label: "13 Oct – 15 Oct", start: "2025-10-13", end: "2025-10-15" },
];
