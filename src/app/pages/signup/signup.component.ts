import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { SignupService } from '../../services/signup.service';
import { Subject } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnDestroy {
  name = '';
  job = '';
  loading = false;
  error = '';
  response: any = null;
  private destroy$ = new Subject<void>();
  successMessage: string | null = null;

  jobs = [
    { value: '', label: 'Job' },
    { value: 'Designer', label: 'Designer' },
    { value: 'Engineer', label: 'Engineer' },
    { value: 'Product', label: 'Product' },
    { value: 'leader', label: 'Leader' },
  ];

  constructor(private signupService: SignupService, private router: Router) {}

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    this.loading = true;
    this.error = '';
    this.response = null;

    this.signupService.createUser(this.name, this.job)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => { this.loading = false; })
      )
      .subscribe({
        next: (res) => {
          this.response = res;
          this.successMessage = 'Account created successfully. Redirecting to dashboard…';
          setTimeout(() => this.router.navigate(['/dashboard']), 800);
        },
        error: (err: Error) => {
          this.error = err.message || String(err);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
