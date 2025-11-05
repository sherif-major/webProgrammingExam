<template>
  <q-layout view="hHh lpR fFf" class="bg-grey-1">
    <q-header elevated class="bg-white text-grey-8" height-hint="64">
      <q-toolbar class="GNL__toolbar">
        <q-btn
          flat
          dense
          round
          @click="toggleLeftDrawer"
          aria-label="Menu"
          icon="menu"
          class="q-mr-sm"
        />

        <q-toolbar-title v-if="$q.screen.gt.xs" shrink class="row items-center no-wrap">
          <div class="q-pa-sm"></div>
          <img src="morhipo.png" style=" height: 60px; max-width: 150px" to="/Todo-item" >
        </q-toolbar-title>

        <q-space />

        <q-input class="GNL__toolbar-input" outlined dense v-model="search" color="bg-grey-7 shadow-1" placeholder="Marka, kategori ve ürün arayın.">
          <template v-slot:prepend>
            <q-icon v-if="search === ''" name="search" />
          </template>
          <template v-slot:append>
            <q-btn color="black" label="ara" />
          </template>
</q-input>


        <q-space />

        <div class="q-gutter-sm row items-center no-wrap">
          <q-btn round flat>
            <q-avatar size="39px">
              <img src="https://www.shutterstock.com/image-vector/heart-icon-isolated-on-transparent-600w-654663907.jpg">
            </q-avatar>
            <q-tooltip>Favorilerim</q-tooltip>
          </q-btn>
          <q-btn round flat>
            <q-avatar size="34px">
              <img src="bos_profil.jpg">
            </q-avatar>
            <q-tooltip>Hesabım</q-tooltip>
          </q-btn>
          <q-btn round flat >
            <q-avatar size="34px">
              <img src="https://img.icons8.com/?size=512&id=3536&format=png">
            </q-avatar>
            <q-tooltip>Sepetim</q-tooltip>
          </q-btn>

        </div>
      </q-toolbar>
    </q-header>
    <q-page-container>
      <router-view />
    </q-page-container>


    <q-tabs v-model="tab" class="text-teal">
  <q-tab name="mails" label="Ücretsiz Üyelik" :active-class="'bg-black'" style="color: purple;"></q-tab>
  <q-tab name="mails" label="Üye Girişi" :active-class="'bg-black'" style="color: purple;"></q-tab>
</q-tabs>



    <div class="q-pa-md">
      <div class="row justify-center q-gutter-sm">
    <q-input class="GNL__toolbar-input" outlined dense color="bg-grey-7 shadow-1" placeholder="E-posta adresinizi girin." >
    </q-input>
    <q-input class="GNL__toolbar-input" outlined dense color="bg-grey-7 shadow-1" placeholder="Şifreyi giriniz." >
      <template v-slot:append>
        <div class="row justify-center">
    <q-btn color="white" label="GÖSTER" text-color="purple" />
  </div>

</template>

    </q-input>
  </div>

</div>
<div class="row justify-center">
          <q-btn color="purple" label="  Giriş Yap    " style="width: 40% ; height: 50px;" />
        </div>
        <div class="row justify-center q-my-md">
      <span>Üye değilim </span>
      <router-link to="/uye-ol" class="text-teal">  Şimdi Üye Ol </router-link>
    </div>
  </q-layout>

</template>

<script>
import { ref } from 'vue'
import { fasEarthAmericas, fasFlask } from '@quasar/extras/fontawesome-v6'

export default {
  name: 'GoogleNewsLayout',

  setup () {
    const leftDrawerOpen = ref(false)
    const search = ref('')
    const showAdvanced = ref(false)
    const showDateOptions = ref(false)
    const exactPhrase = ref('')
    const hasWords = ref('')
    const excludeWords = ref('')
    const byWebsite = ref('')
    const byDate = ref('Any time')

    function onClear () {
      exactPhrase.value = ''
      hasWords.value = ''
      excludeWords.value = ''
      byWebsite.value = ''
      byDate.value = 'Any time'
    }

    function changeDate (option) {
      byDate.value = option
      showDateOptions.value = false
    }

    function toggleLeftDrawer () {
      leftDrawerOpen.value = !leftDrawerOpen.value
    }

    return {

      onClear,
      changeDate,
      toggleLeftDrawer
    }
  }
}



</script>

<style lang="sass">
.GNL

  &__toolbar
    height: 64px

  &__toolbar-input
    width: 55%

  &__drawer-item
    line-height: 24px
    border-radius: 0 24px 24px 0
    margin-right: 12px

    .q-item__section--avatar
      .q-icon
        color: #5f6368

    .q-item__label
      color: #3c4043
      letter-spacing: .01785714em
      font-size: .875rem
      font-weight: 500
      line-height: 1.25rem

  &__drawer-footer-link
    color: inherit
    text-decoration: none
    font-weight: 500
    font-size: .75rem

    &:hover
      color: #000
</style>
