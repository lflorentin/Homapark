<template>
  <v-app id="inspire">
    <v-main>
      <v-container class="fill-height custom" fluid>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="8">
            <v-card class="elevation-12" :loading="loading">
              <template slot="progress">
                <v-progress-linear
                    color="green darken-3"
                    height="10"
                    indeterminate
                ></v-progress-linear>
              </template>
              <v-window v-model="step">
                <v-window-item :value="1">
                  <v-row>
                    <v-col cols="12" md="8">
                      <v-card-text class="mt-12">
                        <h1 class="text-center display-2 text--black">Connection</h1>
                        <h4 class="text-center mt-4">Veuillez remplir ce formulaire pour vous connecter.</h4>
                      <v-form ref="form" v-model="valid" lazy-validation
                      @submit.prevent="handleLogin">
                          <br>
                          <br>
                          <v-text-field
                              v-model="user.email"
                              :rules="emailRules"
                              label="Email"
                              name="Email"
                              type="text"
                              color="blue darken-4"
                          />
                          <v-text-field
                              v-model="user.password"
                              :rules="passrule"
                              id="password"
                              label="Password"
                              name="password"
                              type="password"
                              color="blue darken-4"
                          />
                          <div class="text-center mt-3">
                            <br>
                            <br>
                            <v-btn color="success" dark type="submit">Se connecter</v-btn>
                          </div>
                        <div class="text-center mt-3">
                          <br>
                          <br>
                          <v-btn color="success" dark @click="forgot">Mot de passe oublié ?</v-btn>
                        </div>
                        </v-form>
                      </v-card-text>
                    </v-col>
                    <v-col cols="12" md="4" class="white">
                      <v-img
                          class="white--text align-end"
                          height="300px"
                          src="../assets/logo1.png"></v-img>
                      <v-card-text class="black--text mt-12">
                        <h1 class="text-center display-1">Bonjour</h1>
                        <h5
                            class="text-center"
                        >Vous n'avez pas encore de compte inscrivez vous </h5>
                        <br>
                        <div class="text-center">
                          <v-btn class="blue darken-4 white--text" @click="step++">S'enregistrer</v-btn>
                          <br>
                          <br>
                          <v-btn class="blue darken-4 white--text" @click="goHome">Accueil</v-btn>
                        </div>
                      </v-card-text>
                    </v-col>
                  </v-row>
                </v-window-item>
                <v-window-item :value="2">
                  <v-row class="fill-height">
                    <v-col cols="12" md="4" class="white">
                      <v-img
                          class="white--text align-end"
                          height="300px"
                          src="../assets/logo1.png"></v-img>
                      <v-card-text class="black--text mt-12">
                        <h1 class="text-center display-1">Welcome Back!</h1>
                        <h5
                            class="text-center"
                        >Vous avez deja un compte connctez-vous ici </h5>
                        <br>
                        <div class="text-center">
                          <v-btn class="blue darken-4 white--text" @click="step--">Se connecter</v-btn>
                          <br>
                          <br>
                          <v-btn class="blue darken-4 white--text" @click="goHome">Accueil</v-btn>
                        </div>
                      </v-card-text>
                    </v-col>

                    <v-col cols="12" md="8">
                      <v-card-text class="mt-12">
                        <h1 class="text-center display-2 text--black">S'inscrire</h1>
                        <h4 class="text-center mt-4">Veuillez remplir ce formulaire pour vous inscrire.</h4>
                        <v-form
                            ref="form"
                            v-model="valid"
                            lazy-validation                         
                          >
                          <v-container>
                            <v-row>
                              <v-col
                                  cols="12"
                                  md="4"
                              >
                                <v-text-field
                                    v-model="register.firstname"
                                    :rules="nameRules"
                                    label="Nom"
                                    required
                                ></v-text-field>
                              </v-col>

                              <v-col
                                  cols="12"
                                  md="4"
                              >
                                <v-text-field
                                    v-model="register.lastname"
                                    :rules="nameRules"
                                    label="Prénom"
                                    required
                                ></v-text-field>
                              </v-col>

                              <v-col
                                  cols="12"
                                  md="4"
                              >
                                <v-text-field
                                    v-model="register.email"
                                    :rules="emailRules"
                                    label="E-mail"
                                    required
                                ></v-text-field>
                              </v-col>
                            </v-row>
                          </v-container>
                          <v-text-field
                              v-model="register.adresse"
                              :rules="adresseRules"
                              label="Adresse"
                              required
                          ></v-text-field>

                          <v-text-field
                              v-model="register.password"
                              :counter="8"
                              :rules="passrule"
                              label="Mot de passe "
                              required
                          ></v-text-field>

                          <v-text-field
                              v-model="confirmPassword"
                              :counter="8"
                              :rules="passrule"
                              label="Confirmation mot de passe "
                              required
                          ></v-text-field>

                          <v-checkbox
                              v-model="checkbox"
                              :rules="[v => !!v || 'Vous devez acceptez les CGU pour continuer']"
                              label="j'accepte les conditions d'utilisation"
                              required
                          ></v-checkbox>
                          <v-btn
                              :disabled="!valid"
                              color="success"
                              class="mr-4"
                              type="submit" 
                              @click="handleRegister"
                          >
                            Valider
                          </v-btn>
                          <v-btn
                              color="error"
                              class="mr-4"
                              @click="reset"
                          >
                            Reset
                          </v-btn>

                        </v-form>
                      </v-card-text>
                    </v-col>
                  </v-row>
                </v-window-item>
              </v-window>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import User from '../models/user';
import register from "../models/register";

export default {
  data: () => ({
    user: new User('', ''),
    register:new register('','','','',''),
    dialog: false,
    step: 1,
    loading: false,
    valid: true,
    nameRules: [
      v => !!v || 'Ce champs est requis',
      v => (v && v.length <= 10) || 'Name must be less than 10 characters',
    ],
    adresseRules: [
      v => !!v || 'Ce champs est requis',
    ],
    confirmPassword: '',
    passrule: [
      v => !!v || 'Mot de passe requis',
      v => (v && v.length <= 8) || 'le mot de passe doit fair au moins 8 caractère',
    ],
    emailRules: [
      v => !!v || 'Ce champs est requis',
      v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
    ],
    select: null,
    checkbox: false,
  }),
  computed: {
    loggedIn() {
      return this.$store.state.auth.status.loggedIn;
    }
  },
  mounted() {
    if (this.loggedIn) {
      this.$router.push('/UserDashboard');
    }
  },

  methods: {
      goHome () {
        this.$router.replace('/home')
      },
    forgot () {
      this.$router.replace('/forgotPassword')
    },
      validate () {
        this.$refs.form.validate()
        this.loading = true
        setTimeout(() => (this.loading = false), 2000)
      },
      reset () {
        this.$refs.form.reset()
      },
    handleLogin() {
      this.loading = true;
      setTimeout(() => (this.loading = false), 2000)
        if (this.user.email && this.user.password) {
          this.$store.dispatch('auth/login', this.user).then(
              () => {
                this.$router.push('/UserDashboard');
              },
              error => {
                this.loading = false;
                this.message =
                    (error.response && error.response.data && error.response.data.message) ||
                    error.message || error.toString();
              }
          );
        }
      },
      handleRegister() {
      this.message = '';
      this.submitted = true;
        this.$refs.form.validate()
          this.$store.dispatch('auth/register', this.register).then(
            data => {
              console.log(this.user);
              this.message = data.message;
              this.successful = true;
            },
            error => {
              this.message =
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                error.toString();
              this.successful = false;
            }
          );
      },
    }
  }
</script>
