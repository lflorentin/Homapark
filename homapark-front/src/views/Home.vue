<template>
  <v-main>
    <Toolbar />
    <section>
      <v-parallax src="../assets/parking.jpg" height="600">
        <v-layout column align-center justify-center class="white--text">
          <h1 class="white--text mb-2 display-1 text-xs-center" style="font-weight: 900; text-shadow: 3px 2px #000000">HomaPark</h1>
          <div class="white--text subheading mb-3 text-xs-center" style="font-weight: 900; text-shadow: 2px 2px #000000">Votre parking n'a jamais été aussi sûr !</div>
        </v-layout>
      </v-parallax>
    </section>

    <section>
      <v-layout
          column
          wrap
          class="my-5"
          align-center
      >
        <v-flex xs12 sm4 class="my-3">
          <div class="text-xs-center">
            <h2 class="featurette-heading">HomaPark<span class="text-muted"> C'est quoi ?</span></h2>
            <p class="lead" >Une solution pour une <strong  style="font-size: 25px">gestion automatisée</strong> de votre <strong style="font-size: 25px">parking de résidence</strong>.</p>
          </div>
        </v-flex>
      </v-layout>
    </section>

    <v-divider></v-divider>
    <br>

    <section>
      <v-container fluid>
        <v-row justify="space-around">
          <v-col cols="4">
            <div class="subheading">
              <v-card class="elevation-0 transparent">
                <v-img
                    src="../assets/surv.svg"
                    aspect-ratio="1.7"
                ></v-img>
                <v-card-title primary-title class="layout justify-center">
                  <div class="headline text-xs-center">Des caméras</div>
                </v-card-title>
                <v-card-text>
                  Nos caméras sont disposés à l'entrée de votre parking afin d'identifier les véhicules qui souhaites entrer. En comparant votre véhicule avec la base de données, le système laisse passer le véhicule ou non.
                </v-card-text>
              </v-card>
            </div>
            <br>
            <div class="subheading">
              <v-card class="elevation-0 transparent">
                <v-img
                    src="../assets/undraw_security_o890.svg"
                    aspect-ratio="1.7"
                ></v-img>
                <v-card-title primary-title class="layout justify-center">
                  <div class="headline text-xs-center">Confiance</div>
                </v-card-title>
                <v-card-text>
                  En cas d'intrusion dans votre parking, notre système identifie le véhicule comme étant étrangé. Chaque visite est enregistrée dans un historique de visite uniquement accesible par un administrateur.
                </v-card-text>
              </v-card>
            </div>
          </v-col>
          <v-col cols="4">
            <div class="subheading">
              <v-card class="elevation-0 transparent">
                <v-img
                    src="../assets/usersDraw.png"
                    aspect-ratio="1.7"
                ></v-img>
                <v-card-title primary-title class="layout justify-center">
                  <div class="headline">Un enregistrement facile et rapide</div>
                </v-card-title>
                <v-card-text>
                  Chaque utilisateur disposant d'un compte, peut enregistrer son véhicule ou celui d'un invité facile à l'aide d'un simple clic.
                </v-card-text>
              </v-card>
            </div>
            <br>
            <div class="subheading">
              <div class="subheading">
                <v-card class="elevation-0 transparent">
                  <v-img
                      src="../assets/undraw_Firmware_jw6u.svg"
                      aspect-ratio="1.7"
                  ></v-img>
                  <v-card-title primary-title class="layout justify-center">
                    <div class="headline">Principe de fonctionnement</div>
                  </v-card-title>
                  <v-card-text>
                    L'Intelligence Aritificielle du système vérifie dans un premier temps si la photo capturée contient une voiture, puis extrait le numéro de la plaque minéralogique. Une fois le numéro extrait, le résultat est comparé avec la base de données.
                  </v-card-text>
                </v-card>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <v-divider></v-divider>
    <br>

    <br>
    <v-divider></v-divider>
    <br>

    <v-footer dark padless>
      <v-card-text class="py-2 white--text text-center">
        {{ new Date().getFullYear() }} — <strong>HomaPark</strong> <a href="#">Vie privée</a> &middot; <a href="#">Termes</a>
      </v-card-text>
    </v-footer>

  </v-main>
</template>
