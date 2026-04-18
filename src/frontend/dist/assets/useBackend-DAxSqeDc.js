var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a, _client2, _currentResult2, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn2, _b;
import { P as ProtocolError, T as TimeoutWaitingForResponseErrorCode, f as utf8ToBytes, E as ExternalError, M as MissingRootKeyErrorCode, C as Certificate, l as lookupResultToBuffer, R as RequestStatusResponseStatus, U as UnknownError, g as RequestStatusDoneNoReplyErrorCode, h as RejectError, i as CertifiedRejectErrorCode, k as UNREACHABLE_ERROR, I as InputError, m as InvalidReadStateRequestErrorCode, n as ReadRequestType, p as Principal, q as IDL, s as MissingCanisterIdErrorCode, H as HttpAgent, t as encode, Q as QueryResponseStatus, v as UncertifiedRejectErrorCode, w as isV3ResponseBody, x as isV2ResponseBody, y as UncertifiedRejectUpdateErrorCode, z as UnexpectedErrorCode, A as decode, B as Subscribable, D as pendingThenable, F as resolveEnabled, G as shallowEqualObjects, J as resolveStaleTime, K as noop, N as environmentManager, O as isValidTimeout, V as timeUntilStale, W as timeoutManager, X as focusManager, Y as fetchState, Z as replaceData, _ as notifyManager, $ as hashKey, a0 as getDefaultState, r as reactExports, a1 as shouldThrowError, a2 as useQueryClient, a3 as useInternetIdentity, a4 as createActorWithConfig, a5 as Record, a6 as Opt, a7 as Vec, a8 as Service, a9 as Func, aa as Text, ab as Bool, ac as Nat, ad as Tuple, ae as Int } from "./index-KnhBsJW7.js";
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (_canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw ProtocolError.fromCode(new TimeoutWaitingForResponseErrorCode(`Request timed out after ${timeInMsec} msec`, requestId, status));
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
const DEFAULT_POLLING_OPTIONS = {
  preSignReadStateRequest: false
};
function hasProperty(value, property) {
  return Object.prototype.hasOwnProperty.call(value, property);
}
function isObjectWithProperty(value, property) {
  return value !== null && typeof value === "object" && hasProperty(value, property);
}
function hasFunction(value, property) {
  return hasProperty(value, property) && typeof value[property] === "function";
}
function isSignedReadStateRequestWithExpiry(value) {
  return isObjectWithProperty(value, "body") && isObjectWithProperty(value.body, "content") && value.body.content.request_type === ReadRequestType.ReadState && isObjectWithProperty(value.body.content, "ingress_expiry") && typeof value.body.content.ingress_expiry === "object" && value.body.content.ingress_expiry !== null && hasFunction(value.body.content.ingress_expiry, "toHash");
}
async function pollForResponse(agent, canisterId, requestId, options = {}) {
  const path = [utf8ToBytes("request_status"), requestId];
  let state;
  let currentRequest;
  const preSignReadStateRequest = options.preSignReadStateRequest ?? false;
  if (preSignReadStateRequest) {
    currentRequest = await constructRequest({
      paths: [path],
      agent,
      pollingOptions: options
    });
    state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  } else {
    state = await agent.readState(canisterId, { paths: [path] });
  }
  if (agent.rootKey == null) {
    throw ExternalError.fromCode(new MissingRootKeyErrorCode());
  }
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify: options.blsVerify,
    agent
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup_path([...path, utf8ToBytes("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup_path([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing: {
      const strategy = options.strategy ?? defaultStrategy();
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, {
        ...options,
        // Pass over either the strategy already provided or the new one created above
        strategy,
        request: currentRequest
      });
    }
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup_path([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup_path([...path, "reject_message"])));
      const errorCodeBuf = lookupResultToBuffer(cert.lookup_path([...path, "error_code"]));
      const errorCode = errorCodeBuf ? new TextDecoder().decode(errorCodeBuf) : void 0;
      throw RejectError.fromCode(new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, errorCode));
    }
    case RequestStatusResponseStatus.Done:
      throw UnknownError.fromCode(new RequestStatusDoneNoReplyErrorCode(requestId));
  }
  throw UNREACHABLE_ERROR;
}
async function constructRequest(options) {
  var _a2;
  const { paths, agent, pollingOptions } = options;
  if (pollingOptions.request && isSignedReadStateRequestWithExpiry(pollingOptions.request)) {
    return pollingOptions.request;
  }
  const request = await ((_a2 = agent.createReadStateRequest) == null ? void 0 : _a2.call(agent, {
    paths
  }, void 0));
  if (!isSignedReadStateRequestWithExpiry(request)) {
    throw InputError.fromCode(new InvalidReadStateRequestErrorCode(request));
  }
  return request;
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId) {
          throw InputError.fromCode(new MissingCanisterIdErrorCode(config.canisterId));
        }
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: {
            ...DEFAULT_ACTOR_CONFIG,
            ...config,
            canisterId
          },
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options == null ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options == null ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  /**
   * Creates an actor with the given interface factory and configuration.
   *
   * The [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package can be used to generate the interface factory for your canister.
   * @param interfaceFactory - the interface factory for the actor, typically generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package
   * @param configuration - the configuration for the actor
   * @returns an actor with the given interface factory and configuration
   * @example
   * Using the interface factory generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { Actor, HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { idlFactory } from './api/declarations/hello-world.did';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = Actor.createActor(idlFactory, {
   *   agent,
   *   canisterId,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   * @example
   * Using the `createActor` wrapper function generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { createActor } from './api/hello-world';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = createActor(canisterId, {
   *   agent,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   */
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw InputError.fromCode(new MissingCanisterIdErrorCode(configuration.canisterId));
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, msg);
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingOptions: DEFAULT_POLLING_OPTIONS
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a2, _b2;
      options = {
        ...options,
        ...(_b2 = (_a2 = actor[metadataSymbol].config).queryTransform) == null ? void 0 : _b2.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || new HttpAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = {
        ...result.httpDetails,
        requestDetails: result.requestDetails
      };
      switch (result.status) {
        case QueryResponseStatus.Rejected: {
          const uncertifiedRejectErrorCode = new UncertifiedRejectErrorCode(result.requestId, result.reject_code, result.reject_message, result.error_code, result.signatures);
          uncertifiedRejectErrorCode.callContext = {
            canisterId: cid,
            methodName,
            httpDetails
          };
          throw RejectError.fromCode(uncertifiedRejectErrorCode);
        }
        case QueryResponseStatus.Replied:
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a2, _b2;
      options = {
        ...options,
        ...(_b2 = (_a2 = actor[metadataSymbol].config).callTransform) == null ? void 0 : _b2.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || HttpAgent.createSync();
      const { canisterId, effectiveCanisterId, pollingOptions } = {
        ...DEFAULT_ACTOR_CONFIG,
        ...actor[metadataSymbol].config,
        ...options
      };
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid,
        nonce: options.nonce
      });
      let reply;
      let certificate;
      if (isV3ResponseBody(response.body)) {
        if (agent.rootKey == null) {
          throw ExternalError.fromCode(new MissingRootKeyErrorCode());
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: cert,
          rootKey: agent.rootKey,
          canisterId: ecid,
          blsVerify,
          agent
        });
        const path = [utf8ToBytes("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup_path([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup_path([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup_path([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            const certifiedRejectErrorCode = new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, error_code);
            certifiedRejectErrorCode.callContext = {
              canisterId: cid,
              methodName,
              httpDetails: response
            };
            throw RejectError.fromCode(certifiedRejectErrorCode);
          }
        }
      } else if (isV2ResponseBody(response.body)) {
        const { reject_code, reject_message, error_code } = response.body;
        const errorCode = new UncertifiedRejectUpdateErrorCode(requestId, reject_code, reject_message, error_code);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails: response
        };
        throw RejectError.fromCode(errorCode);
      }
      if (response.status === 202) {
        const pollOptions = {
          ...pollingOptions,
          blsVerify
        };
        const response2 = await pollForResponse(agent, ecid, requestId, pollOptions);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = { ...response, requestDetails };
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else {
        const errorCode = new UnexpectedErrorCode(`Call was returned undefined. We cannot determine if the call was successful or not. Return types: [${func.retTypes.map((t) => t.display()).join(",")}].`);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails
        };
        throw UnknownError.fromCode(errorCode);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout2 = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout2));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var MutationObserver = (_b = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client2);
    __privateAdd(this, _currentResult2);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client2, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client2).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client2).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult2);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn2).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client2).getMutationCache().build(__privateGet(this, _client2), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client2 = new WeakMap(), _currentResult2 = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult2, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn2 = function(action) {
  notifyManager.batch(() => {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult2).variables;
      const onMutateResult = __privateGet(this, _currentResult2).context;
      const context = {
        client: __privateGet(this, _client2),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b2 = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b2.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult2));
    });
  });
}, _b);
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b2, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b2 = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b2.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
function hasAccessControl(actor) {
  return typeof actor === "object" && actor !== null && "_initializeAccessControl" in actor;
}
const ACTOR_QUERY_KEY = "actor";
function useActor(createActor2) {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const actorQuery = useQuery({
    queryKey: [ACTOR_QUERY_KEY, identity == null ? void 0 : identity.getPrincipal().toString()],
    queryFn: async () => {
      const isAuthenticated = !!identity;
      if (!isAuthenticated) {
        return await createActorWithConfig(createActor2);
      }
      const actorOptions = {
        agentOptions: {
          identity
        }
      };
      const actor = await createActorWithConfig(createActor2, actorOptions);
      if (hasAccessControl(actor)) {
        await actor._initializeAccessControl();
      }
      return actor;
    },
    // Only refetch when identity changes
    staleTime: Number.POSITIVE_INFINITY,
    // This will cause the actor to be recreated when the identity changes
    enabled: true
  });
  reactExports.useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
      queryClient.refetchQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
    }
  }, [actorQuery.data, queryClient]);
  return {
    actor: actorQuery.data || null,
    isFetching: actorQuery.isFetching
  };
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const Id = Nat;
const GalleryAlbum = Record({
  "id": Id,
  "coverImageUrl": Text,
  "nameEn": Text,
  "nameHi": Text,
  "namePa": Text,
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text
});
const CbseLink = Record({
  "id": Id,
  "url": Text,
  "title": Text,
  "order": Nat,
  "description": Text
});
const Club = Record({
  "id": Nat,
  "nameEn": Text,
  "nameHi": Text,
  "namePa": Text,
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "order": Nat,
  "photo1Url": Text,
  "photo2Url": Text
});
const ClusterSchool = Record({
  "id": Nat,
  "order": Nat,
  "principalName": Text,
  "contactNo": Text,
  "schoolName": Text
});
const ELibraryResource = Record({
  "id": Nat,
  "url": Text,
  "nameEn": Text,
  "nameHi": Text,
  "namePa": Text,
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "enabled": Bool
});
const Timestamp = Text;
const Event = Record({
  "id": Id,
  "status": Text,
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "date": Timestamp,
  "imageUrl": Opt(Text),
  "titleEn": Text,
  "titleHi": Text,
  "titlePa": Text
});
const Highlight = Record({
  "id": Text,
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "order": Nat,
  "icon": Text,
  "valueEn": Text,
  "valueHi": Text,
  "valuePa": Text,
  "titleEn": Text,
  "titleHi": Text,
  "titlePa": Text
});
const HomeworkItem = Record({
  "id": Id,
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "dueDate": Timestamp,
  "subjectEn": Text,
  "subjectHi": Text,
  "subjectPa": Text,
  "dateAssigned": Timestamp,
  "className": Text,
  "titleEn": Text,
  "titleHi": Text,
  "titlePa": Text
});
const MagazineVolume = Record({
  "id": Nat,
  "url": Text,
  "enabled": Bool,
  "titleEn": Text,
  "titleHi": Text,
  "titlePa": Text
});
const NewsItem = Record({
  "id": Id,
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "isPublished": Bool,
  "date": Timestamp,
  "titleEn": Text,
  "titleHi": Text,
  "titlePa": Text
});
const GalleryPhoto = Record({
  "id": Id,
  "imageUrl": Text,
  "captionEn": Text,
  "captionHi": Text,
  "captionPa": Text,
  "albumId": Id
});
const SafetyDocument = Record({
  "id": Nat,
  "url": Text,
  "order": Nat,
  "year": Opt(Text),
  "enabled": Bool,
  "titleEn": Text,
  "titleHi": Text,
  "titlePa": Text
});
const StaffMember = Record({
  "id": Id,
  "nameEn": Text,
  "nameHi": Text,
  "namePa": Text,
  "order": Nat,
  "designationEn": Text,
  "designationHi": Text,
  "designationPa": Text,
  "photoUrl": Text,
  "subjectEn": Text,
  "subjectHi": Text,
  "subjectPa": Text
});
const GuideInfo = Record({
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "photo1Url": Text,
  "photo2Url": Text
});
const MiscLink = Record({
  "url": Text,
  "linkLabel": Text
});
const MiscellaneousInfo = Record({
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "links": Vec(MiscLink)
});
const NoticeShared = Record({
  "id": Nat,
  "contentEn": Text,
  "contentHi": Text,
  "contentPa": Text,
  "canvasSize": Text,
  "createdAt": Text,
  "isBold": Bool,
  "isItalic": Bool,
  "isUnderline": Bool,
  "isEnabled": Bool,
  "updatedAt": Text,
  "imageUrl": Opt(Text),
  "fontFamily": Text,
  "textAlign": Text,
  "fontSize": Text,
  "titleEn": Text,
  "titleHi": Text,
  "titlePa": Text,
  "fontColor": Text
});
const NssInfo = Record({
  "descriptionEn": Text,
  "descriptionHi": Text,
  "descriptionPa": Text,
  "photo1Url": Text,
  "photo2Url": Text
});
const PrincipalMessage = Record({
  "nameEn": Text,
  "nameHi": Text,
  "namePa": Text,
  "messageEn": Text,
  "messageHi": Text,
  "messagePa": Text,
  "designationEn": Text,
  "designationHi": Text,
  "designationPa": Text,
  "photoUrl": Text
});
const QuickLinkOrder = Record({
  "id": Text,
  "order": Nat,
  "enabled": Bool,
  "tabLabel": Text
});
const SchoolInfo = Record({
  "visionEn": Text,
  "visionHi": Text,
  "visionPa": Text,
  "name": Text,
  "email": Text,
  "address": Text,
  "aboutText": Text,
  "missionEn": Text,
  "missionHi": Text,
  "missionPa": Text,
  "achievementsEn": Text,
  "achievementsHi": Text,
  "achievementsPa": Text,
  "phone": Text,
  "taglineEn": Text,
  "taglineHi": Text,
  "taglinePa": Text
});
const SocialMediaLink = Record({
  "url": Text,
  "displayName": Text,
  "platform": Text
});
const AlumniRecord = Record({
  "id": Nat,
  "name": Text,
  "email": Text,
  "mobile": Text,
  "registeredAt": Int,
  "yearOfStudy": Text,
  "presentAddress": Text
});
const DisclosureDoc = Record({
  "id": Nat,
  "order": Nat,
  "docLabelEn": Text,
  "docLabelHi": Text,
  "docLabelPa": Text,
  "pdfUrl": Text
});
const EnrolmentEntry = Record({
  "id": Nat,
  "total": Nat,
  "order": Nat,
  "boys": Nat,
  "section": Text,
  "girls": Nat,
  "className": Text
});
const FeeEntry = Record({
  "id": Nat,
  "class": Text,
  "enabled": Bool,
  "category": Text,
  "amount": Nat
});
Service({
  "addAlbum": Func(
    [Text, Text, Text, Text, Text, Text, Text],
    [GalleryAlbum],
    []
  ),
  "addCbseLink": Func([CbseLink], [CbseLink], []),
  "addClub": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Nat
    ],
    [Club],
    []
  ),
  "addClusterSchool": Func([ClusterSchool], [ClusterSchool], []),
  "addELibraryResource": Func(
    [Text, Text, Text, Text, Text, Text, Text],
    [ELibraryResource],
    []
  ),
  "addEvent": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Opt(Text)
    ],
    [Event],
    []
  ),
  "addHighlight": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Nat
    ],
    [Highlight],
    []
  ),
  "addHomeworkItem": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text
    ],
    [HomeworkItem],
    []
  ),
  "addMagazineVolume": Func(
    [Text, Text, Text, Text],
    [MagazineVolume],
    []
  ),
  "addNewsItem": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Bool
    ],
    [NewsItem],
    []
  ),
  "addPhoto": Func(
    [Nat, Text, Text, Text, Text],
    [GalleryPhoto],
    []
  ),
  "addSafetyDoc": Func(
    [Text, Text, Text, Text, Bool, Nat, Text],
    [SafetyDocument],
    []
  ),
  "addStaffMember": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Nat
    ],
    [StaffMember],
    []
  ),
  "changeAdminPassword": Func(
    [Text, Text, Text],
    [Bool],
    []
  ),
  "deleteAlbum": Func([Nat], [Bool], []),
  "deleteAlumniRecord": Func([Nat], [Bool], []),
  "deleteCbseLink": Func([Nat], [Bool], []),
  "deleteClub": Func([Nat], [Bool], []),
  "deleteClusterSchool": Func([Nat], [Bool], []),
  "deleteELibraryResource": Func([Nat], [Bool], []),
  "deleteEvent": Func([Nat], [Bool], []),
  "deleteHighlight": Func([Text], [Bool], []),
  "deleteHomeworkItem": Func([Nat], [Bool], []),
  "deleteMagazineVolume": Func([Nat], [Bool], []),
  "deleteNewsItem": Func([Nat], [Bool], []),
  "deletePhoto": Func([Nat], [Bool], []),
  "deleteSafetyDoc": Func([Nat], [Bool], []),
  "deleteStaffMember": Func([Nat], [Bool], []),
  "getAlbum": Func([Nat], [Opt(GalleryAlbum)], ["query"]),
  "getAlumniCount": Func([], [Nat], ["query"]),
  "getCbseLink": Func([Nat], [Opt(CbseLink)], ["query"]),
  "getELibraryPortal": Func(
    [],
    [Record({ "url": Text, "name": Text })],
    ["query"]
  ),
  "getEvent": Func([Nat], [Opt(Event)], ["query"]),
  "getGuideInfo": Func([], [GuideInfo], ["query"]),
  "getHighlights": Func([], [Vec(Highlight)], ["query"]),
  "getHomeworkItem": Func([Nat], [Opt(HomeworkItem)], ["query"]),
  "getMiscellaneous": Func([], [MiscellaneousInfo], ["query"]),
  "getNewsItem": Func([Nat], [Opt(NewsItem)], ["query"]),
  "getNotice": Func([], [NoticeShared], ["query"]),
  "getNssInfo": Func([], [NssInfo], ["query"]),
  "getPhoto": Func([Nat], [Opt(GalleryPhoto)], ["query"]),
  "getPrincipalMessage": Func([], [PrincipalMessage], ["query"]),
  "getQuickLinkOrders": Func([], [Vec(QuickLinkOrder)], ["query"]),
  "getSchoolInfo": Func([], [SchoolInfo], ["query"]),
  "getSocialMediaLinks": Func([], [Vec(SocialMediaLink)], ["query"]),
  "getStaffMember": Func([Nat], [Opt(StaffMember)], ["query"]),
  "getVisitorCount": Func([], [Nat], ["query"]),
  "incrementAndGetVisitors": Func([], [Nat], []),
  "listAlbums": Func([], [Vec(GalleryAlbum)], ["query"]),
  "listAlumni": Func([], [Vec(AlumniRecord)], ["query"]),
  "listCbseLinks": Func([], [Vec(CbseLink)], ["query"]),
  "listClubs": Func([], [Vec(Club)], ["query"]),
  "listClusterSchools": Func([], [Vec(ClusterSchool)], ["query"]),
  "listDisclosureDocs": Func([], [Vec(DisclosureDoc)], ["query"]),
  "listELibraryResources": Func(
    [],
    [Vec(ELibraryResource)],
    ["query"]
  ),
  "listEnrolment": Func([], [Vec(EnrolmentEntry)], ["query"]),
  "listEvents": Func([], [Vec(Event)], ["query"]),
  "listFeeEntries": Func([], [Vec(FeeEntry)], ["query"]),
  "listHomework": Func([], [Vec(HomeworkItem)], ["query"]),
  "listHomeworkByClass": Func(
    [Text],
    [Vec(HomeworkItem)],
    ["query"]
  ),
  "listMagazineVolumes": Func([], [Vec(MagazineVolume)], ["query"]),
  "listNews": Func([], [Vec(NewsItem)], ["query"]),
  "listPhotos": Func([], [Vec(GalleryPhoto)], ["query"]),
  "listPhotosByAlbum": Func([Nat], [Vec(GalleryPhoto)], ["query"]),
  "listSafetyDocs": Func([], [Vec(SafetyDocument)], ["query"]),
  "listStaff": Func([], [Vec(StaffMember)], ["query"]),
  "registerAlumni": Func(
    [Text, Text, Text, Text, Text],
    [AlumniRecord],
    []
  ),
  "reorderHighlights": Func(
    [Vec(Tuple(Text, Nat))],
    [],
    []
  ),
  "setNoticeEnabled": Func([Bool], [NoticeShared], []),
  "setQuickLinkEnabled": Func([Text, Bool], [Bool], []),
  "updateAlbum": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text
    ],
    [Bool],
    []
  ),
  "updateCbseLink": Func([CbseLink], [Bool], []),
  "updateClub": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Nat
    ],
    [Bool],
    []
  ),
  "updateClusterSchool": Func([ClusterSchool], [Bool], []),
  "updateDisclosureDoc": Func(
    [Nat, Text, Text, Text, Text],
    [Bool],
    []
  ),
  "updateELibraryPortal": Func([Text, Text], [Bool], []),
  "updateELibraryResource": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Bool
    ],
    [Bool],
    []
  ),
  "updateEnrolmentEntry": Func(
    [Nat, Text, Text, Nat, Nat, Nat],
    [Bool],
    []
  ),
  "updateEvent": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Opt(Text)
    ],
    [Bool],
    []
  ),
  "updateFeeEntry": Func([Nat, Nat, Bool], [Bool], []),
  "updateGuideInfo": Func(
    [Text, Text, Text, Text, Text],
    [],
    []
  ),
  "updateHighlight": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Nat
    ],
    [Bool],
    []
  ),
  "updateHomeworkItem": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text
    ],
    [Bool],
    []
  ),
  "updateMagazineVolume": Func(
    [Nat, Text, Text, Text, Text, Bool],
    [Bool],
    []
  ),
  "updateMiscellaneous": Func(
    [Text, Text, Text, Vec(MiscLink)],
    [],
    []
  ),
  "updateNewsItem": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Bool
    ],
    [Bool],
    []
  ),
  "updateNotice": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Bool,
      Bool,
      Bool,
      Opt(Text),
      Text,
      Text,
      Text
    ],
    [NoticeShared],
    []
  ),
  "updateNssInfo": Func(
    [Text, Text, Text, Text, Text],
    [],
    []
  ),
  "updatePhoto": Func(
    [Nat, Nat, Text, Text, Text, Text],
    [Bool],
    []
  ),
  "updatePrincipalMessage": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text
    ],
    [],
    []
  ),
  "updateQuickLinkOrder": Func([Text, Nat], [Bool], []),
  "updateSafetyDoc": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Bool,
      Nat,
      Text
    ],
    [Bool],
    []
  ),
  "updateSchoolInfo": Func(
    [
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text
    ],
    [],
    []
  ),
  "updateSocialMediaLinks": Func([Vec(SocialMediaLink)], [], []),
  "updateStaffMember": Func(
    [
      Nat,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Text,
      Nat
    ],
    [Bool],
    []
  ),
  "verifyAdmin": Func([Text, Text], [Bool], ["query"])
});
const idlFactory = ({ IDL: IDL2 }) => {
  const Id2 = IDL2.Nat;
  const GalleryAlbum2 = IDL2.Record({
    "id": Id2,
    "coverImageUrl": IDL2.Text,
    "nameEn": IDL2.Text,
    "nameHi": IDL2.Text,
    "namePa": IDL2.Text,
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text
  });
  const CbseLink2 = IDL2.Record({
    "id": Id2,
    "url": IDL2.Text,
    "title": IDL2.Text,
    "order": IDL2.Nat,
    "description": IDL2.Text
  });
  const Club2 = IDL2.Record({
    "id": IDL2.Nat,
    "nameEn": IDL2.Text,
    "nameHi": IDL2.Text,
    "namePa": IDL2.Text,
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "order": IDL2.Nat,
    "photo1Url": IDL2.Text,
    "photo2Url": IDL2.Text
  });
  const ClusterSchool2 = IDL2.Record({
    "id": IDL2.Nat,
    "order": IDL2.Nat,
    "principalName": IDL2.Text,
    "contactNo": IDL2.Text,
    "schoolName": IDL2.Text
  });
  const ELibraryResource2 = IDL2.Record({
    "id": IDL2.Nat,
    "url": IDL2.Text,
    "nameEn": IDL2.Text,
    "nameHi": IDL2.Text,
    "namePa": IDL2.Text,
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "enabled": IDL2.Bool
  });
  const Timestamp2 = IDL2.Text;
  const Event2 = IDL2.Record({
    "id": Id2,
    "status": IDL2.Text,
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "date": Timestamp2,
    "imageUrl": IDL2.Opt(IDL2.Text),
    "titleEn": IDL2.Text,
    "titleHi": IDL2.Text,
    "titlePa": IDL2.Text
  });
  const Highlight2 = IDL2.Record({
    "id": IDL2.Text,
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "order": IDL2.Nat,
    "icon": IDL2.Text,
    "valueEn": IDL2.Text,
    "valueHi": IDL2.Text,
    "valuePa": IDL2.Text,
    "titleEn": IDL2.Text,
    "titleHi": IDL2.Text,
    "titlePa": IDL2.Text
  });
  const HomeworkItem2 = IDL2.Record({
    "id": Id2,
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "dueDate": Timestamp2,
    "subjectEn": IDL2.Text,
    "subjectHi": IDL2.Text,
    "subjectPa": IDL2.Text,
    "dateAssigned": Timestamp2,
    "className": IDL2.Text,
    "titleEn": IDL2.Text,
    "titleHi": IDL2.Text,
    "titlePa": IDL2.Text
  });
  const MagazineVolume2 = IDL2.Record({
    "id": IDL2.Nat,
    "url": IDL2.Text,
    "enabled": IDL2.Bool,
    "titleEn": IDL2.Text,
    "titleHi": IDL2.Text,
    "titlePa": IDL2.Text
  });
  const NewsItem2 = IDL2.Record({
    "id": Id2,
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "isPublished": IDL2.Bool,
    "date": Timestamp2,
    "titleEn": IDL2.Text,
    "titleHi": IDL2.Text,
    "titlePa": IDL2.Text
  });
  const GalleryPhoto2 = IDL2.Record({
    "id": Id2,
    "imageUrl": IDL2.Text,
    "captionEn": IDL2.Text,
    "captionHi": IDL2.Text,
    "captionPa": IDL2.Text,
    "albumId": Id2
  });
  const SafetyDocument2 = IDL2.Record({
    "id": IDL2.Nat,
    "url": IDL2.Text,
    "order": IDL2.Nat,
    "year": IDL2.Opt(IDL2.Text),
    "enabled": IDL2.Bool,
    "titleEn": IDL2.Text,
    "titleHi": IDL2.Text,
    "titlePa": IDL2.Text
  });
  const StaffMember2 = IDL2.Record({
    "id": Id2,
    "nameEn": IDL2.Text,
    "nameHi": IDL2.Text,
    "namePa": IDL2.Text,
    "order": IDL2.Nat,
    "designationEn": IDL2.Text,
    "designationHi": IDL2.Text,
    "designationPa": IDL2.Text,
    "photoUrl": IDL2.Text,
    "subjectEn": IDL2.Text,
    "subjectHi": IDL2.Text,
    "subjectPa": IDL2.Text
  });
  const GuideInfo2 = IDL2.Record({
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "photo1Url": IDL2.Text,
    "photo2Url": IDL2.Text
  });
  const MiscLink2 = IDL2.Record({ "url": IDL2.Text, "linkLabel": IDL2.Text });
  const MiscellaneousInfo2 = IDL2.Record({
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "links": IDL2.Vec(MiscLink2)
  });
  const NoticeShared2 = IDL2.Record({
    "id": IDL2.Nat,
    "contentEn": IDL2.Text,
    "contentHi": IDL2.Text,
    "contentPa": IDL2.Text,
    "canvasSize": IDL2.Text,
    "createdAt": IDL2.Text,
    "isBold": IDL2.Bool,
    "isItalic": IDL2.Bool,
    "isUnderline": IDL2.Bool,
    "isEnabled": IDL2.Bool,
    "updatedAt": IDL2.Text,
    "imageUrl": IDL2.Opt(IDL2.Text),
    "fontFamily": IDL2.Text,
    "textAlign": IDL2.Text,
    "fontSize": IDL2.Text,
    "titleEn": IDL2.Text,
    "titleHi": IDL2.Text,
    "titlePa": IDL2.Text,
    "fontColor": IDL2.Text
  });
  const NssInfo2 = IDL2.Record({
    "descriptionEn": IDL2.Text,
    "descriptionHi": IDL2.Text,
    "descriptionPa": IDL2.Text,
    "photo1Url": IDL2.Text,
    "photo2Url": IDL2.Text
  });
  const PrincipalMessage2 = IDL2.Record({
    "nameEn": IDL2.Text,
    "nameHi": IDL2.Text,
    "namePa": IDL2.Text,
    "messageEn": IDL2.Text,
    "messageHi": IDL2.Text,
    "messagePa": IDL2.Text,
    "designationEn": IDL2.Text,
    "designationHi": IDL2.Text,
    "designationPa": IDL2.Text,
    "photoUrl": IDL2.Text
  });
  const QuickLinkOrder2 = IDL2.Record({
    "id": IDL2.Text,
    "order": IDL2.Nat,
    "enabled": IDL2.Bool,
    "tabLabel": IDL2.Text
  });
  const SchoolInfo2 = IDL2.Record({
    "visionEn": IDL2.Text,
    "visionHi": IDL2.Text,
    "visionPa": IDL2.Text,
    "name": IDL2.Text,
    "email": IDL2.Text,
    "address": IDL2.Text,
    "aboutText": IDL2.Text,
    "missionEn": IDL2.Text,
    "missionHi": IDL2.Text,
    "missionPa": IDL2.Text,
    "achievementsEn": IDL2.Text,
    "achievementsHi": IDL2.Text,
    "achievementsPa": IDL2.Text,
    "phone": IDL2.Text,
    "taglineEn": IDL2.Text,
    "taglineHi": IDL2.Text,
    "taglinePa": IDL2.Text
  });
  const SocialMediaLink2 = IDL2.Record({
    "url": IDL2.Text,
    "displayName": IDL2.Text,
    "platform": IDL2.Text
  });
  const AlumniRecord2 = IDL2.Record({
    "id": IDL2.Nat,
    "name": IDL2.Text,
    "email": IDL2.Text,
    "mobile": IDL2.Text,
    "registeredAt": IDL2.Int,
    "yearOfStudy": IDL2.Text,
    "presentAddress": IDL2.Text
  });
  const DisclosureDoc2 = IDL2.Record({
    "id": IDL2.Nat,
    "order": IDL2.Nat,
    "docLabelEn": IDL2.Text,
    "docLabelHi": IDL2.Text,
    "docLabelPa": IDL2.Text,
    "pdfUrl": IDL2.Text
  });
  const EnrolmentEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "total": IDL2.Nat,
    "order": IDL2.Nat,
    "boys": IDL2.Nat,
    "section": IDL2.Text,
    "girls": IDL2.Nat,
    "className": IDL2.Text
  });
  const FeeEntry2 = IDL2.Record({
    "id": IDL2.Nat,
    "class": IDL2.Text,
    "enabled": IDL2.Bool,
    "category": IDL2.Text,
    "amount": IDL2.Nat
  });
  return IDL2.Service({
    "addAlbum": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [GalleryAlbum2],
      []
    ),
    "addCbseLink": IDL2.Func([CbseLink2], [CbseLink2], []),
    "addClub": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat
      ],
      [Club2],
      []
    ),
    "addClusterSchool": IDL2.Func([ClusterSchool2], [ClusterSchool2], []),
    "addELibraryResource": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [ELibraryResource2],
      []
    ),
    "addEvent": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text)
      ],
      [Event2],
      []
    ),
    "addHighlight": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat
      ],
      [Highlight2],
      []
    ),
    "addHomeworkItem": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text
      ],
      [HomeworkItem2],
      []
    ),
    "addMagazineVolume": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [MagazineVolume2],
      []
    ),
    "addNewsItem": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Bool
      ],
      [NewsItem2],
      []
    ),
    "addPhoto": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [GalleryPhoto2],
      []
    ),
    "addSafetyDoc": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Bool, IDL2.Nat, IDL2.Text],
      [SafetyDocument2],
      []
    ),
    "addStaffMember": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat
      ],
      [StaffMember2],
      []
    ),
    "changeAdminPassword": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text],
      [IDL2.Bool],
      []
    ),
    "deleteAlbum": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteAlumniRecord": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteCbseLink": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteClub": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteClusterSchool": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteELibraryResource": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteEvent": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteHighlight": IDL2.Func([IDL2.Text], [IDL2.Bool], []),
    "deleteHomeworkItem": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteMagazineVolume": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteNewsItem": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deletePhoto": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteSafetyDoc": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "deleteStaffMember": IDL2.Func([IDL2.Nat], [IDL2.Bool], []),
    "getAlbum": IDL2.Func([IDL2.Nat], [IDL2.Opt(GalleryAlbum2)], ["query"]),
    "getAlumniCount": IDL2.Func([], [IDL2.Nat], ["query"]),
    "getCbseLink": IDL2.Func([IDL2.Nat], [IDL2.Opt(CbseLink2)], ["query"]),
    "getELibraryPortal": IDL2.Func(
      [],
      [IDL2.Record({ "url": IDL2.Text, "name": IDL2.Text })],
      ["query"]
    ),
    "getEvent": IDL2.Func([IDL2.Nat], [IDL2.Opt(Event2)], ["query"]),
    "getGuideInfo": IDL2.Func([], [GuideInfo2], ["query"]),
    "getHighlights": IDL2.Func([], [IDL2.Vec(Highlight2)], ["query"]),
    "getHomeworkItem": IDL2.Func([IDL2.Nat], [IDL2.Opt(HomeworkItem2)], ["query"]),
    "getMiscellaneous": IDL2.Func([], [MiscellaneousInfo2], ["query"]),
    "getNewsItem": IDL2.Func([IDL2.Nat], [IDL2.Opt(NewsItem2)], ["query"]),
    "getNotice": IDL2.Func([], [NoticeShared2], ["query"]),
    "getNssInfo": IDL2.Func([], [NssInfo2], ["query"]),
    "getPhoto": IDL2.Func([IDL2.Nat], [IDL2.Opt(GalleryPhoto2)], ["query"]),
    "getPrincipalMessage": IDL2.Func([], [PrincipalMessage2], ["query"]),
    "getQuickLinkOrders": IDL2.Func([], [IDL2.Vec(QuickLinkOrder2)], ["query"]),
    "getSchoolInfo": IDL2.Func([], [SchoolInfo2], ["query"]),
    "getSocialMediaLinks": IDL2.Func([], [IDL2.Vec(SocialMediaLink2)], ["query"]),
    "getStaffMember": IDL2.Func([IDL2.Nat], [IDL2.Opt(StaffMember2)], ["query"]),
    "getVisitorCount": IDL2.Func([], [IDL2.Nat], ["query"]),
    "incrementAndGetVisitors": IDL2.Func([], [IDL2.Nat], []),
    "listAlbums": IDL2.Func([], [IDL2.Vec(GalleryAlbum2)], ["query"]),
    "listAlumni": IDL2.Func([], [IDL2.Vec(AlumniRecord2)], ["query"]),
    "listCbseLinks": IDL2.Func([], [IDL2.Vec(CbseLink2)], ["query"]),
    "listClubs": IDL2.Func([], [IDL2.Vec(Club2)], ["query"]),
    "listClusterSchools": IDL2.Func([], [IDL2.Vec(ClusterSchool2)], ["query"]),
    "listDisclosureDocs": IDL2.Func([], [IDL2.Vec(DisclosureDoc2)], ["query"]),
    "listELibraryResources": IDL2.Func(
      [],
      [IDL2.Vec(ELibraryResource2)],
      ["query"]
    ),
    "listEnrolment": IDL2.Func([], [IDL2.Vec(EnrolmentEntry2)], ["query"]),
    "listEvents": IDL2.Func([], [IDL2.Vec(Event2)], ["query"]),
    "listFeeEntries": IDL2.Func([], [IDL2.Vec(FeeEntry2)], ["query"]),
    "listHomework": IDL2.Func([], [IDL2.Vec(HomeworkItem2)], ["query"]),
    "listHomeworkByClass": IDL2.Func(
      [IDL2.Text],
      [IDL2.Vec(HomeworkItem2)],
      ["query"]
    ),
    "listMagazineVolumes": IDL2.Func([], [IDL2.Vec(MagazineVolume2)], ["query"]),
    "listNews": IDL2.Func([], [IDL2.Vec(NewsItem2)], ["query"]),
    "listPhotos": IDL2.Func([], [IDL2.Vec(GalleryPhoto2)], ["query"]),
    "listPhotosByAlbum": IDL2.Func(
      [IDL2.Nat],
      [IDL2.Vec(GalleryPhoto2)],
      ["query"]
    ),
    "listSafetyDocs": IDL2.Func([], [IDL2.Vec(SafetyDocument2)], ["query"]),
    "listStaff": IDL2.Func([], [IDL2.Vec(StaffMember2)], ["query"]),
    "registerAlumni": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [AlumniRecord2],
      []
    ),
    "reorderHighlights": IDL2.Func(
      [IDL2.Vec(IDL2.Tuple(IDL2.Text, IDL2.Nat))],
      [],
      []
    ),
    "setNoticeEnabled": IDL2.Func([IDL2.Bool], [NoticeShared2], []),
    "setQuickLinkEnabled": IDL2.Func([IDL2.Text, IDL2.Bool], [IDL2.Bool], []),
    "updateAlbum": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text
      ],
      [IDL2.Bool],
      []
    ),
    "updateCbseLink": IDL2.Func([CbseLink2], [IDL2.Bool], []),
    "updateClub": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat
      ],
      [IDL2.Bool],
      []
    ),
    "updateClusterSchool": IDL2.Func([ClusterSchool2], [IDL2.Bool], []),
    "updateDisclosureDoc": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [IDL2.Bool],
      []
    ),
    "updateELibraryPortal": IDL2.Func([IDL2.Text, IDL2.Text], [IDL2.Bool], []),
    "updateELibraryResource": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Bool
      ],
      [IDL2.Bool],
      []
    ),
    "updateEnrolmentEntry": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Nat, IDL2.Nat, IDL2.Nat],
      [IDL2.Bool],
      []
    ),
    "updateEvent": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Opt(IDL2.Text)
      ],
      [IDL2.Bool],
      []
    ),
    "updateFeeEntry": IDL2.Func([IDL2.Nat, IDL2.Nat, IDL2.Bool], [IDL2.Bool], []),
    "updateGuideInfo": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [],
      []
    ),
    "updateHighlight": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat
      ],
      [IDL2.Bool],
      []
    ),
    "updateHomeworkItem": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text
      ],
      [IDL2.Bool],
      []
    ),
    "updateMagazineVolume": IDL2.Func(
      [IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Bool],
      [IDL2.Bool],
      []
    ),
    "updateMiscellaneous": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Vec(MiscLink2)],
      [],
      []
    ),
    "updateNewsItem": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Bool
      ],
      [IDL2.Bool],
      []
    ),
    "updateNotice": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Bool,
        IDL2.Bool,
        IDL2.Bool,
        IDL2.Opt(IDL2.Text),
        IDL2.Text,
        IDL2.Text,
        IDL2.Text
      ],
      [NoticeShared2],
      []
    ),
    "updateNssInfo": IDL2.Func(
      [IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [],
      []
    ),
    "updatePhoto": IDL2.Func(
      [IDL2.Nat, IDL2.Nat, IDL2.Text, IDL2.Text, IDL2.Text, IDL2.Text],
      [IDL2.Bool],
      []
    ),
    "updatePrincipalMessage": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text
      ],
      [],
      []
    ),
    "updateQuickLinkOrder": IDL2.Func([IDL2.Text, IDL2.Nat], [IDL2.Bool], []),
    "updateSafetyDoc": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Bool,
        IDL2.Nat,
        IDL2.Text
      ],
      [IDL2.Bool],
      []
    ),
    "updateSchoolInfo": IDL2.Func(
      [
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text
      ],
      [],
      []
    ),
    "updateSocialMediaLinks": IDL2.Func([IDL2.Vec(SocialMediaLink2)], [], []),
    "updateStaffMember": IDL2.Func(
      [
        IDL2.Nat,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Text,
        IDL2.Nat
      ],
      [IDL2.Bool],
      []
    ),
    "verifyAdmin": IDL2.Func([IDL2.Text, IDL2.Text], [IDL2.Bool], ["query"])
  });
};
function candid_some(value) {
  return [
    value
  ];
}
function candid_none() {
  return [];
}
function record_opt_to_undefined(arg) {
  return arg == null ? void 0 : arg;
}
class Backend {
  constructor(actor, _uploadFile, _downloadFile, processError) {
    this.actor = actor;
    this._uploadFile = _uploadFile;
    this._downloadFile = _downloadFile;
    this.processError = processError;
  }
  async addAlbum(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
    if (this.processError) {
      try {
        const result = await this.actor.addAlbum(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addAlbum(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
      return result;
    }
  }
  async addCbseLink(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addCbseLink(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addCbseLink(arg0);
      return result;
    }
  }
  async addClub(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
    if (this.processError) {
      try {
        const result = await this.actor.addClub(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addClub(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
      return result;
    }
  }
  async addClusterSchool(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addClusterSchool(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addClusterSchool(arg0);
      return result;
    }
  }
  async addELibraryResource(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
    if (this.processError) {
      try {
        const result = await this.actor.addELibraryResource(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addELibraryResource(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
      return result;
    }
  }
  async addEvent(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
    if (this.processError) {
      try {
        const result = await this.actor.addEvent(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, to_candid_opt_n1(this._uploadFile, this._downloadFile, arg8));
        return from_candid_Event_n2(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addEvent(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, to_candid_opt_n1(this._uploadFile, this._downloadFile, arg8));
      return from_candid_Event_n2(this._uploadFile, this._downloadFile, result);
    }
  }
  async addHighlight(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
    if (this.processError) {
      try {
        const result = await this.actor.addHighlight(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addHighlight(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
      return result;
    }
  }
  async addHomeworkItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
    if (this.processError) {
      try {
        const result = await this.actor.addHomeworkItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addHomeworkItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
      return result;
    }
  }
  async addMagazineVolume(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.addMagazineVolume(arg0, arg1, arg2, arg3);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addMagazineVolume(arg0, arg1, arg2, arg3);
      return result;
    }
  }
  async addNewsItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
    if (this.processError) {
      try {
        const result = await this.actor.addNewsItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addNewsItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
      return result;
    }
  }
  async addPhoto(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.addPhoto(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addPhoto(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async addSafetyDoc(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
    if (this.processError) {
      try {
        const result = await this.actor.addSafetyDoc(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
        return from_candid_SafetyDocument_n5(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addSafetyDoc(arg0, arg1, arg2, arg3, arg4, arg5, arg6);
      return from_candid_SafetyDocument_n5(this._uploadFile, this._downloadFile, result);
    }
  }
  async addStaffMember(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
    if (this.processError) {
      try {
        const result = await this.actor.addStaffMember(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addStaffMember(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
      return result;
    }
  }
  async changeAdminPassword(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.changeAdminPassword(arg0, arg1, arg2);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.changeAdminPassword(arg0, arg1, arg2);
      return result;
    }
  }
  async deleteAlbum(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteAlbum(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteAlbum(arg0);
      return result;
    }
  }
  async deleteAlumniRecord(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteAlumniRecord(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteAlumniRecord(arg0);
      return result;
    }
  }
  async deleteCbseLink(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteCbseLink(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteCbseLink(arg0);
      return result;
    }
  }
  async deleteClub(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteClub(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteClub(arg0);
      return result;
    }
  }
  async deleteClusterSchool(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteClusterSchool(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteClusterSchool(arg0);
      return result;
    }
  }
  async deleteELibraryResource(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteELibraryResource(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteELibraryResource(arg0);
      return result;
    }
  }
  async deleteEvent(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteEvent(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteEvent(arg0);
      return result;
    }
  }
  async deleteHighlight(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteHighlight(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteHighlight(arg0);
      return result;
    }
  }
  async deleteHomeworkItem(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteHomeworkItem(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteHomeworkItem(arg0);
      return result;
    }
  }
  async deleteMagazineVolume(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteMagazineVolume(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteMagazineVolume(arg0);
      return result;
    }
  }
  async deleteNewsItem(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteNewsItem(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteNewsItem(arg0);
      return result;
    }
  }
  async deletePhoto(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deletePhoto(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deletePhoto(arg0);
      return result;
    }
  }
  async deleteSafetyDoc(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteSafetyDoc(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteSafetyDoc(arg0);
      return result;
    }
  }
  async deleteStaffMember(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteStaffMember(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteStaffMember(arg0);
      return result;
    }
  }
  async getAlbum(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getAlbum(arg0);
        return from_candid_opt_n7(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getAlbum(arg0);
      return from_candid_opt_n7(this._uploadFile, this._downloadFile, result);
    }
  }
  async getAlumniCount() {
    if (this.processError) {
      try {
        const result = await this.actor.getAlumniCount();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getAlumniCount();
      return result;
    }
  }
  async getCbseLink(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getCbseLink(arg0);
        return from_candid_opt_n8(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getCbseLink(arg0);
      return from_candid_opt_n8(this._uploadFile, this._downloadFile, result);
    }
  }
  async getELibraryPortal() {
    if (this.processError) {
      try {
        const result = await this.actor.getELibraryPortal();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getELibraryPortal();
      return result;
    }
  }
  async getEvent(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getEvent(arg0);
        return from_candid_opt_n9(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getEvent(arg0);
      return from_candid_opt_n9(this._uploadFile, this._downloadFile, result);
    }
  }
  async getGuideInfo() {
    if (this.processError) {
      try {
        const result = await this.actor.getGuideInfo();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getGuideInfo();
      return result;
    }
  }
  async getHighlights() {
    if (this.processError) {
      try {
        const result = await this.actor.getHighlights();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getHighlights();
      return result;
    }
  }
  async getHomeworkItem(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getHomeworkItem(arg0);
        return from_candid_opt_n10(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getHomeworkItem(arg0);
      return from_candid_opt_n10(this._uploadFile, this._downloadFile, result);
    }
  }
  async getMiscellaneous() {
    if (this.processError) {
      try {
        const result = await this.actor.getMiscellaneous();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getMiscellaneous();
      return result;
    }
  }
  async getNewsItem(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getNewsItem(arg0);
        return from_candid_opt_n11(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getNewsItem(arg0);
      return from_candid_opt_n11(this._uploadFile, this._downloadFile, result);
    }
  }
  async getNotice() {
    if (this.processError) {
      try {
        const result = await this.actor.getNotice();
        return from_candid_NoticeShared_n12(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getNotice();
      return from_candid_NoticeShared_n12(this._uploadFile, this._downloadFile, result);
    }
  }
  async getNssInfo() {
    if (this.processError) {
      try {
        const result = await this.actor.getNssInfo();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getNssInfo();
      return result;
    }
  }
  async getPhoto(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getPhoto(arg0);
        return from_candid_opt_n14(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPhoto(arg0);
      return from_candid_opt_n14(this._uploadFile, this._downloadFile, result);
    }
  }
  async getPrincipalMessage() {
    if (this.processError) {
      try {
        const result = await this.actor.getPrincipalMessage();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPrincipalMessage();
      return result;
    }
  }
  async getQuickLinkOrders() {
    if (this.processError) {
      try {
        const result = await this.actor.getQuickLinkOrders();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getQuickLinkOrders();
      return result;
    }
  }
  async getSchoolInfo() {
    if (this.processError) {
      try {
        const result = await this.actor.getSchoolInfo();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getSchoolInfo();
      return result;
    }
  }
  async getSocialMediaLinks() {
    if (this.processError) {
      try {
        const result = await this.actor.getSocialMediaLinks();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getSocialMediaLinks();
      return result;
    }
  }
  async getStaffMember(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getStaffMember(arg0);
        return from_candid_opt_n15(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getStaffMember(arg0);
      return from_candid_opt_n15(this._uploadFile, this._downloadFile, result);
    }
  }
  async getVisitorCount() {
    if (this.processError) {
      try {
        const result = await this.actor.getVisitorCount();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getVisitorCount();
      return result;
    }
  }
  async incrementAndGetVisitors() {
    if (this.processError) {
      try {
        const result = await this.actor.incrementAndGetVisitors();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.incrementAndGetVisitors();
      return result;
    }
  }
  async listAlbums() {
    if (this.processError) {
      try {
        const result = await this.actor.listAlbums();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listAlbums();
      return result;
    }
  }
  async listAlumni() {
    if (this.processError) {
      try {
        const result = await this.actor.listAlumni();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listAlumni();
      return result;
    }
  }
  async listCbseLinks() {
    if (this.processError) {
      try {
        const result = await this.actor.listCbseLinks();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listCbseLinks();
      return result;
    }
  }
  async listClubs() {
    if (this.processError) {
      try {
        const result = await this.actor.listClubs();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listClubs();
      return result;
    }
  }
  async listClusterSchools() {
    if (this.processError) {
      try {
        const result = await this.actor.listClusterSchools();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listClusterSchools();
      return result;
    }
  }
  async listDisclosureDocs() {
    if (this.processError) {
      try {
        const result = await this.actor.listDisclosureDocs();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listDisclosureDocs();
      return result;
    }
  }
  async listELibraryResources() {
    if (this.processError) {
      try {
        const result = await this.actor.listELibraryResources();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listELibraryResources();
      return result;
    }
  }
  async listEnrolment() {
    if (this.processError) {
      try {
        const result = await this.actor.listEnrolment();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listEnrolment();
      return result;
    }
  }
  async listEvents() {
    if (this.processError) {
      try {
        const result = await this.actor.listEvents();
        return from_candid_vec_n16(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listEvents();
      return from_candid_vec_n16(this._uploadFile, this._downloadFile, result);
    }
  }
  async listFeeEntries() {
    if (this.processError) {
      try {
        const result = await this.actor.listFeeEntries();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listFeeEntries();
      return result;
    }
  }
  async listHomework() {
    if (this.processError) {
      try {
        const result = await this.actor.listHomework();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listHomework();
      return result;
    }
  }
  async listHomeworkByClass(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listHomeworkByClass(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listHomeworkByClass(arg0);
      return result;
    }
  }
  async listMagazineVolumes() {
    if (this.processError) {
      try {
        const result = await this.actor.listMagazineVolumes();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listMagazineVolumes();
      return result;
    }
  }
  async listNews() {
    if (this.processError) {
      try {
        const result = await this.actor.listNews();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listNews();
      return result;
    }
  }
  async listPhotos() {
    if (this.processError) {
      try {
        const result = await this.actor.listPhotos();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listPhotos();
      return result;
    }
  }
  async listPhotosByAlbum(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listPhotosByAlbum(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listPhotosByAlbum(arg0);
      return result;
    }
  }
  async listSafetyDocs() {
    if (this.processError) {
      try {
        const result = await this.actor.listSafetyDocs();
        return from_candid_vec_n17(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listSafetyDocs();
      return from_candid_vec_n17(this._uploadFile, this._downloadFile, result);
    }
  }
  async listStaff() {
    if (this.processError) {
      try {
        const result = await this.actor.listStaff();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listStaff();
      return result;
    }
  }
  async registerAlumni(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.registerAlumni(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.registerAlumni(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async reorderHighlights(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.reorderHighlights(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.reorderHighlights(arg0);
      return result;
    }
  }
  async setNoticeEnabled(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.setNoticeEnabled(arg0);
        return from_candid_NoticeShared_n12(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setNoticeEnabled(arg0);
      return from_candid_NoticeShared_n12(this._uploadFile, this._downloadFile, result);
    }
  }
  async setQuickLinkEnabled(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.setQuickLinkEnabled(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setQuickLinkEnabled(arg0, arg1);
      return result;
    }
  }
  async updateAlbum(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
    if (this.processError) {
      try {
        const result = await this.actor.updateAlbum(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateAlbum(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
      return result;
    }
  }
  async updateCbseLink(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateCbseLink(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateCbseLink(arg0);
      return result;
    }
  }
  async updateClub(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
    if (this.processError) {
      try {
        const result = await this.actor.updateClub(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateClub(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
      return result;
    }
  }
  async updateClusterSchool(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateClusterSchool(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateClusterSchool(arg0);
      return result;
    }
  }
  async updateDisclosureDoc(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.updateDisclosureDoc(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateDisclosureDoc(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async updateELibraryPortal(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateELibraryPortal(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateELibraryPortal(arg0, arg1);
      return result;
    }
  }
  async updateELibraryResource(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
    if (this.processError) {
      try {
        const result = await this.actor.updateELibraryResource(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateELibraryResource(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
      return result;
    }
  }
  async updateEnrolmentEntry(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.updateEnrolmentEntry(arg0, arg1, arg2, arg3, arg4, arg5);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateEnrolmentEntry(arg0, arg1, arg2, arg3, arg4, arg5);
      return result;
    }
  }
  async updateEvent(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
    if (this.processError) {
      try {
        const result = await this.actor.updateEvent(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, to_candid_opt_n1(this._uploadFile, this._downloadFile, arg9));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateEvent(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, to_candid_opt_n1(this._uploadFile, this._downloadFile, arg9));
      return result;
    }
  }
  async updateFeeEntry(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.updateFeeEntry(arg0, arg1, arg2);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateFeeEntry(arg0, arg1, arg2);
      return result;
    }
  }
  async updateGuideInfo(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.updateGuideInfo(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateGuideInfo(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async updateHighlight(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
    if (this.processError) {
      try {
        const result = await this.actor.updateHighlight(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateHighlight(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
      return result;
    }
  }
  async updateHomeworkItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12) {
    if (this.processError) {
      try {
        const result = await this.actor.updateHomeworkItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateHomeworkItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12);
      return result;
    }
  }
  async updateMagazineVolume(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.updateMagazineVolume(arg0, arg1, arg2, arg3, arg4, arg5);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateMagazineVolume(arg0, arg1, arg2, arg3, arg4, arg5);
      return result;
    }
  }
  async updateMiscellaneous(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.updateMiscellaneous(arg0, arg1, arg2, arg3);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateMiscellaneous(arg0, arg1, arg2, arg3);
      return result;
    }
  }
  async updateNewsItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
    if (this.processError) {
      try {
        const result = await this.actor.updateNewsItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateNewsItem(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8);
      return result;
    }
  }
  async updateNotice(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13, arg14) {
    if (this.processError) {
      try {
        const result = await this.actor.updateNotice(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, to_candid_opt_n1(this._uploadFile, this._downloadFile, arg11), arg12, arg13, arg14);
        return from_candid_NoticeShared_n12(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateNotice(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, to_candid_opt_n1(this._uploadFile, this._downloadFile, arg11), arg12, arg13, arg14);
      return from_candid_NoticeShared_n12(this._uploadFile, this._downloadFile, result);
    }
  }
  async updateNssInfo(arg0, arg1, arg2, arg3, arg4) {
    if (this.processError) {
      try {
        const result = await this.actor.updateNssInfo(arg0, arg1, arg2, arg3, arg4);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateNssInfo(arg0, arg1, arg2, arg3, arg4);
      return result;
    }
  }
  async updatePhoto(arg0, arg1, arg2, arg3, arg4, arg5) {
    if (this.processError) {
      try {
        const result = await this.actor.updatePhoto(arg0, arg1, arg2, arg3, arg4, arg5);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updatePhoto(arg0, arg1, arg2, arg3, arg4, arg5);
      return result;
    }
  }
  async updatePrincipalMessage(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
    if (this.processError) {
      try {
        const result = await this.actor.updatePrincipalMessage(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updatePrincipalMessage(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
      return result;
    }
  }
  async updateQuickLinkOrder(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateQuickLinkOrder(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateQuickLinkOrder(arg0, arg1);
      return result;
    }
  }
  async updateSafetyDoc(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSafetyDoc(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSafetyDoc(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7);
      return result;
    }
  }
  async updateSchoolInfo(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13, arg14, arg15, arg16) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSchoolInfo(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13, arg14, arg15, arg16);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSchoolInfo(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11, arg12, arg13, arg14, arg15, arg16);
      return result;
    }
  }
  async updateSocialMediaLinks(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSocialMediaLinks(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSocialMediaLinks(arg0);
      return result;
    }
  }
  async updateStaffMember(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11) {
    if (this.processError) {
      try {
        const result = await this.actor.updateStaffMember(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateStaffMember(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10, arg11);
      return result;
    }
  }
  async verifyAdmin(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.verifyAdmin(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.verifyAdmin(arg0, arg1);
      return result;
    }
  }
}
function from_candid_Event_n2(_uploadFile, _downloadFile, value) {
  return from_candid_record_n3(_uploadFile, _downloadFile, value);
}
function from_candid_NoticeShared_n12(_uploadFile, _downloadFile, value) {
  return from_candid_record_n13(_uploadFile, _downloadFile, value);
}
function from_candid_SafetyDocument_n5(_uploadFile, _downloadFile, value) {
  return from_candid_record_n6(_uploadFile, _downloadFile, value);
}
function from_candid_opt_n10(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n11(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n14(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n15(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n4(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n7(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n8(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n9(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Event_n2(_uploadFile, _downloadFile, value[0]);
}
function from_candid_record_n13(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    contentEn: value.contentEn,
    contentHi: value.contentHi,
    contentPa: value.contentPa,
    canvasSize: value.canvasSize,
    createdAt: value.createdAt,
    isBold: value.isBold,
    isItalic: value.isItalic,
    isUnderline: value.isUnderline,
    isEnabled: value.isEnabled,
    updatedAt: value.updatedAt,
    imageUrl: record_opt_to_undefined(from_candid_opt_n4(_uploadFile, _downloadFile, value.imageUrl)),
    fontFamily: value.fontFamily,
    textAlign: value.textAlign,
    fontSize: value.fontSize,
    titleEn: value.titleEn,
    titleHi: value.titleHi,
    titlePa: value.titlePa,
    fontColor: value.fontColor
  };
}
function from_candid_record_n3(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    status: value.status,
    descriptionEn: value.descriptionEn,
    descriptionHi: value.descriptionHi,
    descriptionPa: value.descriptionPa,
    date: value.date,
    imageUrl: record_opt_to_undefined(from_candid_opt_n4(_uploadFile, _downloadFile, value.imageUrl)),
    titleEn: value.titleEn,
    titleHi: value.titleHi,
    titlePa: value.titlePa
  };
}
function from_candid_record_n6(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    url: value.url,
    order: value.order,
    year: record_opt_to_undefined(from_candid_opt_n4(_uploadFile, _downloadFile, value.year)),
    enabled: value.enabled,
    titleEn: value.titleEn,
    titleHi: value.titleHi,
    titlePa: value.titlePa
  };
}
function from_candid_vec_n16(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Event_n2(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n17(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_SafetyDocument_n5(_uploadFile, _downloadFile, x));
}
function to_candid_opt_n1(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(value);
}
function createActor(canisterId, _uploadFile, _downloadFile, options = {}) {
  const agent = options.agent || HttpAgent.createSync({
    ...options.agentOptions
  });
  if (options.agent && options.agentOptions) {
    console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
  }
  const actor = Actor.createActor(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions
  });
  return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
function useBackendActor() {
  return useActor(createActor);
}
function extActor(actor) {
  if (!actor) return null;
  return actor;
}
function useSchoolInfo() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["schoolInfo"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getSchoolInfo();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateSchoolInfo() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (info) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSchoolInfo(
        info.name,
        info.taglineEn,
        info.taglineHi,
        info.taglinePa,
        info.address,
        info.phone,
        info.email,
        info.aboutText,
        info.visionEn,
        info.visionHi,
        info.visionPa,
        info.missionEn,
        info.missionHi,
        info.missionPa,
        info.achievementsEn,
        info.achievementsHi,
        info.achievementsPa
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["schoolInfo"] })
  });
}
function usePrincipalMessage() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["principalMessage"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getPrincipalMessage();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdatePrincipalMessage() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (msg) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePrincipalMessage(
        msg.nameEn,
        msg.nameHi,
        msg.namePa,
        msg.designationEn,
        msg.designationHi,
        msg.designationPa,
        msg.messageEn,
        msg.messageHi,
        msg.messagePa,
        msg.photoUrl
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["principalMessage"] })
  });
}
function useNews() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["news"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNews();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddNews() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addNewsItem(
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.date,
        item.isPublished
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["news"] })
  });
}
function useUpdateNews() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateNewsItem(
        item.id,
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.date,
        item.isPublished
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["news"] })
  });
}
function useDeleteNews() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteNewsItem(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["news"] })
  });
}
function useEvents() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listEvents();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddEvent() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addEvent(
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.date,
        item.status,
        item.imageUrl ?? null
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] })
  });
}
function useUpdateEvent() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateEvent(
        item.id,
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.date,
        item.status,
        item.imageUrl ?? null
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] })
  });
}
function useDeleteEvent() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteEvent(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["events"] })
  });
}
function useAlbums() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["albums"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAlbums();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddAlbum() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (album) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addAlbum(
        album.nameEn,
        album.nameHi,
        album.namePa,
        album.descriptionEn,
        album.descriptionHi,
        album.descriptionPa,
        album.coverImageUrl
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["albums"] })
  });
}
function useUpdateAlbum() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (album) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateAlbum(
        album.id,
        album.nameEn,
        album.nameHi,
        album.namePa,
        album.descriptionEn,
        album.descriptionHi,
        album.descriptionPa,
        album.coverImageUrl
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["albums"] })
  });
}
function useDeleteAlbum() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteAlbum(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["albums"] })
  });
}
function usePhotos() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["photos"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPhotos();
    },
    enabled: !!actor && !isFetching
  });
}
function usePhotosByAlbum(albumId) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["photos", albumId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPhotosByAlbum(albumId);
    },
    enabled: !!actor && !isFetching
  });
}
function useAddPhoto() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (photo) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPhoto(
        photo.albumId,
        photo.imageUrl,
        photo.captionEn,
        photo.captionHi,
        photo.captionPa
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["photos"] })
  });
}
function useUpdatePhoto() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (photo) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePhoto(
        photo.id,
        photo.albumId,
        photo.imageUrl,
        photo.captionEn,
        photo.captionHi,
        photo.captionPa
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["photos"] })
  });
}
function useDeletePhoto() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deletePhoto(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["photos"] })
  });
}
function useHomework() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["homework"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHomework();
    },
    enabled: !!actor && !isFetching
  });
}
function useHomeworkByClass(className) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["homework", className],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listHomeworkByClass(className);
    },
    enabled: !!actor && !isFetching && !!className
  });
}
function useAddHomework() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addHomeworkItem(
        item.className,
        item.subjectEn,
        item.subjectHi,
        item.subjectPa,
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.dateAssigned,
        item.dueDate
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homework"] })
  });
}
function useUpdateHomework() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (item) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateHomeworkItem(
        item.id,
        item.className,
        item.subjectEn,
        item.subjectHi,
        item.subjectPa,
        item.titleEn,
        item.titleHi,
        item.titlePa,
        item.descriptionEn,
        item.descriptionHi,
        item.descriptionPa,
        item.dateAssigned,
        item.dueDate
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homework"] })
  });
}
function useDeleteHomework() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteHomeworkItem(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["homework"] })
  });
}
function useStaff() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["staff"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStaff();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddStaff() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (member) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addStaffMember(
        member.nameEn,
        member.nameHi,
        member.namePa,
        member.designationEn,
        member.designationHi,
        member.designationPa,
        member.subjectEn,
        member.subjectHi,
        member.subjectPa,
        member.photoUrl,
        member.order
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] })
  });
}
function useUpdateStaff() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (member) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateStaffMember(
        member.id,
        member.nameEn,
        member.nameHi,
        member.namePa,
        member.designationEn,
        member.designationHi,
        member.designationPa,
        member.subjectEn,
        member.subjectHi,
        member.subjectPa,
        member.photoUrl,
        member.order
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] })
  });
}
function useDeleteStaff() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteStaffMember(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] })
  });
}
function useCbseLinks() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["cbseLinks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCbseLinks();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddCbseLink() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (link) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addCbseLink(link);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cbseLinks"] })
  });
}
function useUpdateCbseLink() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (link) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateCbseLink(link);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cbseLinks"] })
  });
}
function useDeleteCbseLink() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteCbseLink(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["cbseLinks"] })
  });
}
function useMagazineVolumes() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["magazineVolumes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMagazineVolumes();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddMagazineVolume() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      titleEn,
      titleHi,
      titlePa,
      url
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMagazineVolume(titleEn, titleHi, titlePa, url);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["magazineVolumes"] })
  });
}
function useUpdateMagazineVolume() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      titleEn,
      titleHi,
      titlePa,
      url,
      enabled
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMagazineVolume(
        id,
        titleEn,
        titleHi,
        titlePa,
        url,
        enabled
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["magazineVolumes"] })
  });
}
function useDeleteMagazineVolume() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteMagazineVolume(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["magazineVolumes"] })
  });
}
function useSafetyPledge() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["safetyPledge"],
    queryFn: async () => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.getSafetyPledge();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateSafetyPledge() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ text, enabled }) => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.updateSafetyPledge(text, enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["safetyPledge"] })
  });
}
function useFacilities() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["facilities"],
    queryFn: async () => {
      const ext = extActor(actor);
      if (!ext) return [];
      return ext.listFacilities();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddFacility() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      title,
      description,
      category,
      photo1Url,
      photo2Url,
      order
    }) => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.addFacility(
        title,
        description,
        category,
        photo1Url,
        photo2Url,
        order
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] })
  });
}
function useUpdateFacility() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      title,
      description,
      category,
      photo1Url,
      photo2Url,
      order
    }) => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.updateFacility(
        id,
        title,
        description,
        category,
        photo1Url,
        photo2Url,
        order
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] })
  });
}
function useDeleteFacility() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      const ext = extActor(actor);
      if (!ext) throw new Error("Actor not ready");
      return ext.deleteFacility(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] })
  });
}
function useSafetyDocuments() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["safetyDocuments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSafetyDocs();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddSafetyDoc() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      titleEn,
      titleHi,
      titlePa,
      url,
      enabled,
      order,
      year
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addSafetyDoc(
        titleEn,
        titleHi,
        titlePa,
        url,
        enabled,
        order,
        year
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["safetyDocuments"] })
  });
}
function useUpdateSafetyDoc() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      titleEn,
      titleHi,
      titlePa,
      url,
      enabled,
      order,
      year
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSafetyDoc(
        id,
        titleEn,
        titleHi,
        titlePa,
        url,
        enabled,
        order,
        year
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["safetyDocuments"] })
  });
}
function useDeleteSafetyDoc() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteSafetyDoc(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["safetyDocuments"] })
  });
}
function useClubs() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["clubs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClubs();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddClub() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (club) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addClub(
        club.nameEn,
        club.nameHi,
        club.namePa,
        club.descriptionEn,
        club.descriptionHi,
        club.descriptionPa,
        club.photo1Url,
        club.photo2Url,
        club.order
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clubs"] })
  });
}
function useUpdateClub() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (club) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateClub(
        club.id,
        club.nameEn,
        club.nameHi,
        club.namePa,
        club.descriptionEn,
        club.descriptionHi,
        club.descriptionPa,
        club.photo1Url,
        club.photo2Url,
        club.order
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clubs"] })
  });
}
function useDeleteClub() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteClub(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clubs"] })
  });
}
function useNssInfo() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["nssInfo"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getNssInfo();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateNssInfo() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      descriptionEn,
      descriptionHi,
      descriptionPa,
      photo1Url,
      photo2Url
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateNssInfo(
        descriptionEn,
        descriptionHi,
        descriptionPa,
        photo1Url,
        photo2Url
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["nssInfo"] })
  });
}
function useGuideInfo() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["guideInfo"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getGuideInfo();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateGuideInfo() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      descriptionEn,
      descriptionHi,
      descriptionPa,
      photo1Url,
      photo2Url
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateGuideInfo(
        descriptionEn,
        descriptionHi,
        descriptionPa,
        photo1Url,
        photo2Url
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["guideInfo"] })
  });
}
function useDisclosureDocs() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["disclosureDocs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDisclosureDocs();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateDisclosureDoc() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      docLabelEn,
      docLabelHi,
      docLabelPa,
      pdfUrl
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateDisclosureDoc(
        id,
        docLabelEn,
        docLabelHi,
        docLabelPa,
        pdfUrl
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["disclosureDocs"] })
  });
}
function useClusterSchools() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["clusterSchools"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClusterSchools();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddClusterSchool() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (school) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addClusterSchool(school);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clusterSchools"] })
  });
}
function useUpdateClusterSchool() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (school) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateClusterSchool(school);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clusterSchools"] })
  });
}
function useDeleteClusterSchool() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteClusterSchool(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["clusterSchools"] })
  });
}
function useEnrolment() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["enrolment"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listEnrolment();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateEnrolmentEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      className,
      section,
      boys,
      girls,
      total
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateEnrolmentEntry(
        id,
        className,
        section,
        boys,
        girls,
        total
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["enrolment"] })
  });
}
function useFeeStructure() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["feeStructure"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeeEntries();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateFeeEntry() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      amount,
      enabled
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateFeeEntry(id, amount, enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feeStructure"] })
  });
}
function useChangeAdminPassword() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: ({
      currentPassword,
      newPassword,
      newUsername
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.changeAdminPassword(
        currentPassword,
        newUsername,
        newPassword
      );
    }
  });
}
function useQuickLinkOrders() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["quickLinkOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuickLinkOrders();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateQuickLinkOrder() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, order }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateQuickLinkOrder(id, order);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quickLinkOrders"] })
  });
}
function useSetQuickLinkEnabled() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, enabled }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setQuickLinkEnabled(id, enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quickLinkOrders"] })
  });
}
function useMiscellaneous() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["miscellaneous"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getMiscellaneous();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateMiscellaneous() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (info) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMiscellaneous(
        info.descriptionEn,
        info.descriptionHi,
        info.descriptionPa,
        info.links
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["miscellaneous"] })
  });
}
function useELibraryResources() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["eLibraryResources"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.listELibraryResources();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching
  });
}
function useELibraryPortal() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["eLibraryPortal"],
    queryFn: async () => {
      if (!actor) return { name: "", url: "" };
      try {
        return await actor.getELibraryPortal();
      } catch {
        return { name: "", url: "" };
      }
    },
    enabled: !!actor && !isFetching
  });
}
function useAddELibraryResource() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      nameEn,
      nameHi,
      namePa,
      url,
      descriptionEn,
      descriptionHi,
      descriptionPa
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addELibraryResource(
        nameEn,
        nameHi,
        namePa,
        url,
        descriptionEn,
        descriptionHi,
        descriptionPa
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eLibraryResources"] })
  });
}
function useUpdateELibraryResource() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      nameEn,
      nameHi,
      namePa,
      url,
      descriptionEn,
      descriptionHi,
      descriptionPa,
      enabled
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateELibraryResource(
        id,
        nameEn,
        nameHi,
        namePa,
        url,
        descriptionEn,
        descriptionHi,
        descriptionPa,
        enabled
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eLibraryResources"] })
  });
}
function useDeleteELibraryResource() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteELibraryResource(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eLibraryResources"] })
  });
}
function useUpdateELibraryPortal() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ name, url }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateELibraryPortal(name, url);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["eLibraryPortal"] })
  });
}
function useSocialMediaLinks() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["socialMediaLinks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSocialMediaLinks();
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateSocialMediaLinks() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (links) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSocialMediaLinks(links);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["socialMediaLinks"] })
  });
}
function useHighlights() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["highlights"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHighlights();
    },
    enabled: !!actor && !isFetching
  });
}
function useAddHighlight() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (highlight) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addHighlight(
        highlight.id,
        highlight.icon,
        highlight.titleEn,
        highlight.titleHi,
        highlight.titlePa,
        highlight.valueEn,
        highlight.valueHi,
        highlight.valuePa,
        highlight.descriptionEn,
        highlight.descriptionHi,
        highlight.descriptionPa,
        highlight.order
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights"] })
  });
}
function useUpdateHighlight() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (highlight) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateHighlight(
        highlight.id,
        highlight.icon,
        highlight.titleEn,
        highlight.titleHi,
        highlight.titlePa,
        highlight.valueEn,
        highlight.valueHi,
        highlight.valuePa,
        highlight.descriptionEn,
        highlight.descriptionHi,
        highlight.descriptionPa,
        highlight.order
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights"] })
  });
}
function useDeleteHighlight() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteHighlight(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights"] })
  });
}
function useReorderHighlights() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (ids) => {
      if (!actor) throw new Error("Actor not ready");
      const orders = ids.map(
        (id, idx) => [id, BigInt(idx)]
      );
      return actor.reorderHighlights(orders);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["highlights"] })
  });
}
function useAlumniRecords() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["alumni"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAlumni();
    },
    enabled: !!actor && !isFetching
  });
}
function useAlumniCount() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["alumniCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getAlumniCount();
    },
    enabled: !!actor && !isFetching
  });
}
function useRegisterAlumni() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      name,
      mobile,
      yearOfStudy,
      presentAddress,
      email
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.registerAlumni(
        name,
        mobile,
        yearOfStudy,
        presentAddress,
        email
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["alumni"] });
      qc.invalidateQueries({ queryKey: ["alumniCount"] });
    }
  });
}
function useDeleteAlumni() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteAlumniRecord(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["alumni"] });
      qc.invalidateQueries({ queryKey: ["alumniCount"] });
    }
  });
}
const NOTICE_EXTRA_KEY = "notice_extra_settings";
function loadNoticeExtra() {
  try {
    const raw = localStorage.getItem(NOTICE_EXTRA_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
  }
  return {};
}
function saveNoticeExtra(extra) {
  try {
    localStorage.setItem(NOTICE_EXTRA_KEY, JSON.stringify(extra));
  } catch {
  }
}
function useNotice() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["notice"],
    queryFn: async () => {
      const extra = loadNoticeExtra();
      if (!actor)
        return {
          title: "",
          titleEn: "",
          titleHi: "",
          titlePa: "",
          content: "",
          contentEn: "",
          contentHi: "",
          contentPa: "",
          isEnabled: false,
          ...extra
        };
      try {
        const raw = await actor.getNotice();
        return {
          title: raw.titleEn,
          titleEn: raw.titleEn,
          titleHi: raw.titleHi,
          titlePa: raw.titlePa,
          content: raw.contentEn,
          contentEn: raw.contentEn,
          contentHi: raw.contentHi,
          contentPa: raw.contentPa,
          isEnabled: raw.isEnabled,
          fontSize: raw.fontSize ?? "large",
          fontColor: raw.fontColor ?? "#1a1a1a",
          isBold: raw.isBold ?? true,
          isItalic: raw.isItalic ?? false,
          isUnderline: raw.isUnderline ?? false,
          // New fields now stored in backend; localStorage as fallback
          imageUrl: raw.imageUrl ?? extra.imageUrl ?? "",
          canvasSize: raw.canvasSize ?? extra.canvasSize ?? "medium",
          fontFamily: raw.fontFamily ?? extra.fontFamily ?? "sans-serif",
          textAlign: raw.textAlign ?? extra.textAlign ?? "left"
        };
      } catch {
        return {
          title: "",
          titleEn: "",
          titleHi: "",
          titlePa: "",
          content: "",
          contentEn: "",
          contentHi: "",
          contentPa: "",
          isEnabled: false,
          ...extra
        };
      }
    },
    enabled: !!actor && !isFetching
  });
}
function useUpdateNotice() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      titleEn,
      titleHi,
      titlePa,
      contentEn,
      contentHi,
      contentPa,
      fontSize,
      fontColor,
      isBold,
      isItalic,
      isUnderline,
      imageUrl,
      fontFamily,
      textAlign,
      canvasSize
    }) => {
      if (!actor) throw new Error("Actor not ready");
      saveNoticeExtra({ imageUrl, fontFamily, textAlign, canvasSize });
      return actor.updateNotice(
        titleEn,
        titleHi,
        titlePa,
        contentEn,
        contentHi,
        contentPa,
        fontSize ?? "large",
        fontColor ?? "#1a1a1a",
        isBold ?? true,
        isItalic ?? false,
        isUnderline ?? false,
        (imageUrl == null ? void 0 : imageUrl.trim()) ? imageUrl.trim() : null,
        canvasSize ?? "medium",
        fontFamily ?? "sans-serif",
        textAlign ?? "left"
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notice"] })
  });
}
function useSetNoticeEnabled() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (enabled) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.setNoticeEnabled(enabled);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notice"] })
  });
}
export {
  useUpdateSchoolInfo as $,
  createActor as A,
  usePhotos as B,
  useHomework as C,
  useAddNews as D,
  ExternalLink as E,
  useUpdateNews as F,
  useDeleteNews as G,
  useAddEvent as H,
  useUpdateEvent as I,
  useDeleteEvent as J,
  useAddAlbum as K,
  useUpdateAlbum as L,
  useDeleteAlbum as M,
  useAddPhoto as N,
  useUpdatePhoto as O,
  useDeletePhoto as P,
  useAddHomework as Q,
  useUpdateHomework as R,
  useDeleteHomework as S,
  useAddStaff as T,
  Users as U,
  useUpdateStaff as V,
  useDeleteStaff as W,
  useUpdatePrincipalMessage as X,
  useAddCbseLink as Y,
  useUpdateCbseLink as Z,
  useDeleteCbseLink as _,
  useNews as a,
  useNotice as a0,
  useSocialMediaLinks as a1,
  useAddFacility as a2,
  useUpdateFacility as a3,
  useDeleteFacility as a4,
  useUpdateSafetyPledge as a5,
  useUpdateSafetyDoc as a6,
  useAddClub as a7,
  useUpdateClub as a8,
  useDeleteClub as a9,
  useUpdateMagazineVolume as aA,
  useDeleteMagazineVolume as aB,
  useAddSafetyDoc as aC,
  useDeleteSafetyDoc as aD,
  useUpdateNotice as aE,
  useSetNoticeEnabled as aF,
  useRegisterAlumni as aG,
  useUpdateNssInfo as aa,
  useUpdateGuideInfo as ab,
  useUpdateDisclosureDoc as ac,
  useAddClusterSchool as ad,
  useUpdateClusterSchool as ae,
  useDeleteClusterSchool as af,
  useUpdateEnrolmentEntry as ag,
  useUpdateFeeEntry as ah,
  useChangeAdminPassword as ai,
  useUpdateQuickLinkOrder as aj,
  useSetQuickLinkEnabled as ak,
  useUpdateMiscellaneous as al,
  useELibraryResources as am,
  useUpdateELibraryPortal as an,
  useAddELibraryResource as ao,
  useUpdateELibraryResource as ap,
  useDeleteELibraryResource as aq,
  useUpdateSocialMediaLinks as ar,
  useAddHighlight as as,
  useUpdateHighlight as at,
  useDeleteHighlight as au,
  useReorderHighlights as av,
  useAlumniRecords as aw,
  useAlumniCount as ax,
  useDeleteAlumni as ay,
  useAddMagazineVolume as az,
  useEvents as b,
  createLucideIcon as c,
  usePrincipalMessage as d,
  useQuickLinkOrders as e,
  useHighlights as f,
  useAlbums as g,
  usePhotosByAlbum as h,
  useHomeworkByClass as i,
  useStaff as j,
  useCbseLinks as k,
  useFacilities as l,
  useSafetyPledge as m,
  useSafetyDocuments as n,
  useClubs as o,
  useNssInfo as p,
  useGuideInfo as q,
  useDisclosureDocs as r,
  useClusterSchools as s,
  useEnrolment as t,
  useSchoolInfo as u,
  useFeeStructure as v,
  useELibraryPortal as w,
  useMagazineVolumes as x,
  useMiscellaneous as y,
  useActor as z
};
