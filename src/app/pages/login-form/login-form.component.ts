import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html'
})
export class LoginFormComponent {
  form: FormGroup;
  busy = false;
  msg = '';
  msgType: 'ok' | 'error' | null = null;

  // <-- fb and auth are actually USED below
  constructor(private fb: FormBuilder, private auth: AuthService) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get email() {
  return this.form.get('email');
}

get password() {
  return this.form.get('password');
}

  get emailInvalid() {
    const c = this.form.get('email');
    return c?.touched && c.invalid;
  }
  get passwordInvalid() {
    const c = this.form.get('password');
    return c?.touched && c.invalid;
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) return;
    const { email, password } = this.form.value as { email: string; password: string };

    try {
      this.busy = true;
      this.msg = '';
      this.msgType = null;

      // <-- uses auth here
      const res = await this.auth.login(email, password);
      this.msg = `Success! Token: ${res.token}`;
      this.msgType = 'ok';
    } catch (e: any) {
      this.msg = e?.error?.error || e?.message || 'Login failed';
      this.msgType = 'error';
    } finally {
      this.busy = false;
    }
  }
}
