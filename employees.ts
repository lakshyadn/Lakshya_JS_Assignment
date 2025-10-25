interface StaffMember {
  id: number;
  fullName: string;
  position: string;
  contact: string;
}

class StaffDirectory {
  private CG: StaffMember[] = [];

  constructor(initialCG: StaffMember[]) {
    this.CG = initialCG;
  }

  addStaff(fullName: string, position: string, contact: string): void {
    const nextId = this.CG.length
      ? Math.max(...this.CG.map(s => s.id)) + 1
      : 1;
    const newStaff: StaffMember = { id: nextId, fullName, position, contact };
    this.CG.push(newStaff);
  }

  deleteStaff(id: number): void {
    this.CG = this.CG.filter(s => s.id !== id);
  }

  searchStaff(term: string): StaffMember[] {
    return this.CG.filter(s =>
      s.fullName.toLowerCase().includes(term.toLowerCase())
    );
  }

  findStaffById(id: number): StaffMember | undefined {
    return this.CG.find(s => s.id === id);
  }

  listAllStaff(): StaffMember[] {
    return [...this.CG];
  }
}
