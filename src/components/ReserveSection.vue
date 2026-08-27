<script setup>
import { computed, onUnmounted, reactive, ref } from 'vue'
import { showToast } from '../composables/useToast'

const form = reactive({
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: '',
  note: ''
})

const errors = reactive({
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: ''
})

const success = ref(false)
let successTimer = null

const minDate = computed(() => {
  const today = new Date()
  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-')
})

const fieldEls = {}
const setFieldRef = (name) => (el) => {
  fieldEls[name] = el
}

const validators = {
  name: (value) => {
    if (!value.trim()) return '请填写您的姓名'
    if (value.trim().length < 2) return '姓名至少需要 2 个字'
    return ''
  },
  phone: (value) => {
    if (!value.trim()) return '请填写手机号'
    if (!/^1[3-9]\d{9}$/.test(value.trim())) return '请填写有效的 11 位手机号'
    return ''
  },
  date: (value) => {
    if (!value) return '请选择就餐日期'
    if (value < minDate.value) return '预约日期不能早于今天'
    return ''
  },
  time: (value) => {
    if (!value) return '请选择就餐时间'
    return ''
  },
  guests: (value) => {
    if (!value) return '请选择就餐人数'
    return ''
  }
}

const validateField = (name) => {
  errors[name] = validators[name](form[name])
}

const onSubmit = () => {
  let firstInvalid = null

  Object.keys(validators).forEach((name) => {
    errors[name] = validators[name](form[name])
    if (errors[name] && !firstInvalid) firstInvalid = name
  })

  if (firstInvalid) {
    fieldEls[firstInvalid]?.focus()
    showToast('还有信息没填好，请检查一下')
    return
  }

  success.value = true
  Object.keys(form).forEach((key) => {
    form[key] = ''
  })
  showToast('预约提交成功，我们会尽快致电与您确认')

  clearTimeout(successTimer)
  successTimer = setTimeout(() => {
    success.value = false
  }, 8000)
}

onUnmounted(() => clearTimeout(successTimer))
</script>

<template>
  <section class="reserve" id="reserve">
    <div class="container reserve-inner">
      <div class="reserve-info" v-reveal>
        <p class="section-kicker">RESERVATION</p>
        <h2>预订座位</h2>
        <p class="reserve-desc">晚市与节假日座位紧张，建议提前预约，我们会为你留一盏灯。</p>
        <ul class="contact-list">
          <li>
            <span class="contact-icon">☎</span>
            <span><strong>订座电话</strong><a href="tel:4008886666">400-888-6666</a></span>
          </li>
          <li>
            <span class="contact-icon">⌖</span>
            <span><strong>店铺地址</strong><em>幸福路 88 号（地铁 2 号线幸福路站 A 口）</em></span>
          </li>
          <li>
            <span class="contact-icon">◷</span>
            <span><strong>营业时间</strong><em>11:00 – 14:30 · 17:00 – 次日 1:00</em></span>
          </li>
        </ul>
      </div>

      <form class="reserve-form" v-reveal novalidate @submit.prevent="onSubmit">
        <h3>填写预约信息</h3>

        <div class="form-row">
          <div class="field" :class="{ error: errors.name }">
            <label for="rName">姓名</label>
            <input
              id="rName"
              v-model="form.name"
              type="text"
              name="name"
              placeholder="怎么称呼您"
              autocomplete="name"
              :ref="setFieldRef('name')"
              @input="validateField('name')"
              @blur="validateField('name')"
            >
            <p v-if="errors.name" class="field-error">{{ errors.name }}</p>
          </div>
          <div class="field" :class="{ error: errors.phone }">
            <label for="rPhone">手机号</label>
            <input
              id="rPhone"
              v-model="form.phone"
              type="tel"
              name="phone"
              placeholder="用于确认预约"
              autocomplete="tel"
              :ref="setFieldRef('phone')"
              @input="validateField('phone')"
              @blur="validateField('phone')"
            >
            <p v-if="errors.phone" class="field-error">{{ errors.phone }}</p>
          </div>
        </div>

        <div class="form-row">
          <div class="field" :class="{ error: errors.date }">
            <label for="rDate">日期</label>
            <input
              id="rDate"
              v-model="form.date"
              type="date"
              name="date"
              :min="minDate"
              :ref="setFieldRef('date')"
              @input="validateField('date')"
              @blur="validateField('date')"
            >
            <p v-if="errors.date" class="field-error">{{ errors.date }}</p>
          </div>
          <div class="field" :class="{ error: errors.time }">
            <label for="rTime">时间</label>
            <input
              id="rTime"
              v-model="form.time"
              type="time"
              name="time"
              :ref="setFieldRef('time')"
              @input="validateField('time')"
              @blur="validateField('time')"
            >
            <p v-if="errors.time" class="field-error">{{ errors.time }}</p>
          </div>
        </div>

        <div class="field" :class="{ error: errors.guests }">
          <label for="rGuests">就餐人数</label>
          <select
            id="rGuests"
            v-model="form.guests"
            name="guests"
            :ref="setFieldRef('guests')"
            @change="validateField('guests')"
            @blur="validateField('guests')"
          >
            <option value="">请选择人数</option>
            <option value="1">1 位</option>
            <option value="2">2 位</option>
            <option value="3">3 位</option>
            <option value="4">4 位</option>
            <option value="5">5 位</option>
            <option value="6">6 位</option>
            <option value="7">7 位</option>
            <option value="8">8 位以上</option>
          </select>
          <p v-if="errors.guests" class="field-error">{{ errors.guests }}</p>
        </div>

        <div class="field">
          <label for="rNote">备注（选填）</label>
          <textarea
            id="rNote"
            v-model="form.note"
            name="note"
            rows="3"
            placeholder="忌口、特殊要求或庆祝安排……"
          ></textarea>
        </div>

        <div v-if="success" class="form-success" role="status">
          ✓ 预约已提交，我们会尽快致电与您确认，期待您的光临。
        </div>

        <button class="btn btn-primary btn-block" type="submit">提交预约</button>
      </form>
    </div>
  </section>
</template>
