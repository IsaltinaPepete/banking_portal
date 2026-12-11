import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { signal, computed } from '@angular/core';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { FormControl } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  title = 'Gestão de Clientes';
  isLoading = true;
  name = '';
  searchControl = new FormControl('', {
    nonNullable: true,
  });

  customers = signal<{ id: number; name: string; status: string }[]>([
    { id: 1, name: 'Maria', status: 'ACTIVE' },
    { id: 2, name: 'João', status: 'INACTIVE' },
    { id: 3, name: 'Ana', status: 'ACTIVE' },
  ]);

  status = 'ACTIVE';

  totalCustomers = this.customers().length;
  totalActiveCustomers = this.customers().filter((customer) => customer.status === 'ACTIVE').length;
  totalInactiveCustomers = this.customers().filter((customer) => customer.status === 'INACTIVE')
    .length;

  searchQuery = signal('');
  
  filteredCustomers = computed(() =>
    this.customers().filter((customer) =>
      customer.name.toLowerCase().includes(this.searchQuery().toLowerCase()),
    ),
  );

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((value) => {
        this.searchQuery.set(value);
      });
  }
}
